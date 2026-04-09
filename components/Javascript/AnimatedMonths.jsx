"use client";

import { useState, useEffect } from "react";
import CalendarImage from "./CalendarImage";

import imageJan from "@/public/imageJan.jpg";
import imageFeb from "@/public/imageFeb.webp";
import imageMar from "@/public/imageMar.avif";
import imageApr from "@/public/imageApr.jpg";
import imageMay from "@/public/imageMay.jpg";
import imageJune from "@/public/imageJune.webp";
import imageJuly from "@/public/imageJuly.webp";
import imageAug from "@/public/imageAug.jpg";
import imageSep from "@/public/imageSep.jpg";
import imageOct from "@/public/imageOct.jpg";
import imageNov from "@/public/imageNov.webp";
import imageDec from "@/public/imageDec.webp";

const AnimatedMonths = ({ month }) => {
  const monthImages = {
    1: { src: imageJan, alt: "January" },
    2: { src: imageFeb, alt: "February" },
    3: { src: imageMar, alt: "March" },
    4: { src: imageApr, alt: "April" },
    5: { src: imageMay, alt: "May" },
    6: { src: imageJune, alt: "June" },
    7: { src: imageJuly, alt: "July" },
    8: { src: imageAug, alt: "August" },
    9: { src: imageSep, alt: "September" },
    10: { src: imageOct, alt: "October" },
    11: { src: imageNov, alt: "November" },
    12: { src: imageDec, alt: "December" },
  };

  const currentImageData = monthImages[month] || monthImages[1];
  const [previousImageData, setPreviousImageData] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const newImageData = monthImages[month] || monthImages[1];
    if (newImageData.src !== currentImageData.src) {
      setPreviousImageData(currentImageData);
      setIsTransitioning(true);
      const timeout = setTimeout(() => {
        setPreviousImageData(null);
        setIsTransitioning(false);
      }, 700);
      return () => clearTimeout(timeout);
    }
  }, [month]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {previousImageData && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${isTransitioning ? "opacity-0" : "opacity-100"}`}
        >
          <CalendarImage
            src={previousImageData.src}
            alt={previousImageData.alt}
          />
        </div>
      )}
      <div className="absolute inset-0 transition-opacity duration-700 ease-in-out opacity-100">
        <CalendarImage src={currentImageData.src} alt={currentImageData.alt} />
      </div>
    </div>
  );
};

export default AnimatedMonths;
