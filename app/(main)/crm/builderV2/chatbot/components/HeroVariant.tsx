interface HeroVariant {
  id: number;
  description: string;
  html: string;
}

interface HeroVariantProps {
  variant: HeroVariant;
  onSelect: (variant: HeroVariant) => void;
  isSelected?: boolean;
}

export const HeroVariant: React.FC<HeroVariantProps> = ({ variant, onSelect, isSelected }) => {
  // Create a single handler function
  const handleClick = () => {
    // console.log("Variant clicked:", variant.id);
    onSelect(variant);
  };

  return (
    <div 
      className={`cursor-pointer rounded-lg border-2 transition-all hover:border-[#2E6CFF] ${
        isSelected ? 'border-[#2E6CFF]' : 'border-gray-200'
      }`}
      onClick={handleClick} // Add click handler to the entire container
    >
      <div className="h-40 w-full overflow-hidden rounded bg-gray-100">
        <iframe
          srcDoc={variant.html}
          className="h-full w-full transform scale-[0.25] origin-top-left"
          style={{ width: '400%', height: '400%', pointerEvents: 'none' }} // Add pointerEvents: 'none' to prevent iframe from capturing clicks
        />
      </div>
    </div>
  );
};
