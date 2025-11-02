type CalorieDisplayProps = {
  calories: number;
  text: string;
  className: string;
};

export default function CalorieDisplay({
  calories,
  text,
  className,
}: CalorieDisplayProps) {
  return (
    <p className="text-white font-bold rounded-full grid grid-cols-1 gap-2.5 text-center">
      <span className={`font-black text-6xl ${className}`}>{calories}</span>
      {text}
    </p>
  );
}
