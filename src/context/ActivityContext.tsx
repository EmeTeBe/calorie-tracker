import { createContext } from "react";
import type {
  ActivityActions,
  ActivityState,
} from "../reducers/activity-reducer";

type ActivityContextProps = {
  state: ActivityState;
  dispatch: React.ActionDispatch<[action: ActivityActions]>;
  caloriesConsumed: number;
  caloriesBurned: number;
  netCalories: number;
};

export const ActivityContext = createContext<ActivityContextProps>(null!);
