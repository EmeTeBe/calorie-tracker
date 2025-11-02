import { useEffect, useState } from "react";
import type { Activity } from "../types";
import { categories } from "../data/categories";
import type {
  ActivityActions,
  ActivityState,
} from "../reducers/activity-reducer";

type FromProps = {
  dispatch: React.ActionDispatch<[action: ActivityActions]>;
  state: ActivityState;
};

const initialActivity: Activity = {
  id: crypto.randomUUID(),
  category: 1,
  nameActivity: "",
  calories: 0,
};

export default function Form({ dispatch, state }: FromProps) {
  const [activity, setActivity] = useState<Activity>(initialActivity);

  useEffect(() => {
    if (state.activeId) {
      const selectedActivity = state.activities.filter(
        (stateActivity) => stateActivity.id === state.activeId
      )[0];
      setActivity(selectedActivity);
    }
  }, [state]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const isNumberField = ["category", "calories"].includes(e.target.id);

    setActivity({
      ...activity,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value,
    });
  };

  const isValidActivity = () => {
    const { nameActivity, calories } = activity;
    return nameActivity.trim() !== "" && calories > 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({ type: "save-activity", payload: { newActivity: activity } });

    setActivity({
      ...initialActivity,
      id: crypto.randomUUID(),
    });
  };

  return (
    <form
      className="space-y-5 bg-white shadow p-10 rounded-lg"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="category" className="font-bold">
          Categoría:
        </label>
        <select
          className="border border-slate-300 p-2 rounded-lg w-full bg-white"
          name=""
          id="category"
          value={activity.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="nameActivity" className="font-bold">
          Actividad:
        </label>

        <input
          id="nameActivity"
          type="text"
          className="border border-slate-300 p-2 rounded-lg w-full"
          placeholder="Ej. Comida, jugo de naranja, Ensalada, Ejercicios..."
          value={activity.nameActivity}
          onChange={handleChange}
        />
      </div>
      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="calories" className="font-bold">
          Calorias:
        </label>

        <input
          id="calories"
          type="number"
          className="border border-slate-300 p-2 rounded-lg w-full"
          placeholder="Calorias. Ej. 300, 400, 600..."
          value={activity.calories}
          onChange={handleChange}
        />
      </div>
      <input
        type="submit"
        className="bg-gray-800 rounded-lg hover:bg-gray-500 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
        value={activity.category === 1 ? "Agregar comida" : "agregar ejercicio"}
        disabled={!isValidActivity()}
      />
    </form>
  );
}
