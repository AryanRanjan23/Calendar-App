import Image from "next/image";

const CalendarImage = ({ src, alt }) => {
  return (
    <div className="relative w-full h-full">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover object-center"   // ← This is the key
        priority
      />
    </div>
  );
};

export default CalendarImage;