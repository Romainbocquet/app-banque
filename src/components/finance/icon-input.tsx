import { Input } from "@/components/ui/input";

const iconSuggestions = [
  "💼",
  "🏠",
  "🏡",
  "💰",
  "📈",
  "🧾",
  "⚡",
  "📱",
  "🌐",
  "🚇",
  "🚲",
  "🍽️",
  "🛒",
  "🍔",
  "🍸",
  "🎬",
  "🎮",
  "✈️",
  "🏖️",
  "🛠️",
  "🎁",
  "❤️",
];

type IconInputProps = {
  id: string;
  name?: string;
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  "aria-label"?: string;
};

export function IconInput({
  id,
  name = "icon",
  defaultValue,
  placeholder = "💼",
  required,
  "aria-label": ariaLabel,
}: IconInputProps) {
  const listId = `${id}-suggestions`;

  return (
    <>
      <Input
        aria-label={ariaLabel}
        defaultValue={defaultValue}
        id={id}
        list={listId}
        name={name}
        placeholder={placeholder}
        required={required}
      />
      <datalist id={listId}>
        {iconSuggestions.map((icon) => (
          <option key={icon} value={icon} />
        ))}
      </datalist>
    </>
  );
}
