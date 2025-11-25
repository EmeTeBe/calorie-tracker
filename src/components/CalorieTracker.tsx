import CalorieDisplay from "./CalorieDisplay";
import { useActivity } from "../hooks/useActivity";

export default function CalorieTracker() {
  const { caloriesConsumed, caloriesBurned, netCalories } = useActivity();

  return (
    <>
      <h2 className="text-4xl font-bold text-white text-center">
        Resumen de Calorias
      </h2>
      <div className="flex flex-col items-center md:flex-row md:justify-around gap-5 mt-10">
        <CalorieDisplay
          calories={caloriesConsumed}
          text="Consumidas"
          className={"text-lime-400"}
        />
        <CalorieDisplay
          calories={caloriesBurned}
          text="Qumadas"
          className={"text-amber-400"}
        />
        <CalorieDisplay
          calories={netCalories}
          text="Resto"
          className={netCalories < 1 ? "text-amber-400" : "text-lime-400"}
        />
      </div>
    </>
  );
}
