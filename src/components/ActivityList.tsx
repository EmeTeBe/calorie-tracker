import type { Activity } from "../types";
import { categories } from "../data/categories";
import { PencilSquareIcon, XCircleIcon } from "@heroicons/react/24/solid";
import { useActivity } from "../hooks/useActivity";

const CATEGORY_NAMES = Object.fromEntries(
  categories.map((cat) => [cat.id, cat.name])
);

export default function ActivityList() {
  const { state, dispatch } = useActivity();
  const { activities } = state;

  const getCategoryName = (category: Activity["category"]) =>
    CATEGORY_NAMES[category] || "";

  const handleEdit = (id: Activity["id"]) => {
    dispatch({
      type: "set-activeId",
      payload: { id: id },
    });
    setTimeout(() => {
      const formElement = document.getElementById("activity-form");
      if (formElement) {
        formElement.scrollIntoView({ behavior: "smooth", block: "end" });
      }
    }, 100);
  };

  return (
    <>
      <h2 className="text-4xl font-bold text-slate-600 text-center">
        Comida y Actividades
      </h2>

      {activities.length === 0 ? (
        <p className="text-center mt-5">No hay actividades aún...</p>
      ) : (
        activities.map((activity) => (
          <div
            key={activity.id}
            className="px-5 py-10 mt-5 bg-white flex justify-between shadow"
          >
            <div className="space-y-2 relative">
              <p
                className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${
                  activity.category === 1 ? "bg-lime-500" : "bg-amber-500"
                }`}
              >
                {getCategoryName(activity.category)}
              </p>
              <p className="text-2xl uppercase font-bold pt-5">
                {activity.nameActivity}
              </p>
              <p
                className={`font-bold text-3xl ${
                  activity.category === 1 ? "text-lime-500" : "text-amber-500"
                }`}
              >
                {activity.calories} <span>Calorias</span>
              </p>
            </div>
            <div className="flex gap-5 items-center">
              <button onClick={() => handleEdit(activity.id)}>
                <PencilSquareIcon className="h-8 w-8 text-stone-500 cursor-pointer" />
              </button>
              <button
                onClick={() =>
                  dispatch({
                    type: "delete-activity",
                    payload: { id: activity.id },
                  })
                }
              >
                <XCircleIcon className="h-8 w-8 text-red-600 cursor-pointer" />
              </button>
            </div>
          </div>
        ))
      )}
    </>
  );
}
