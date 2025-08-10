import solarInstallImage from "@assets/IMG_20191108_185919699_1754856850192.jpg";
import batterySystemImage from "@assets/2015-08-22 20.01.45_1754857016184.jpg";
import solarThermalImage from "@assets/2014-11-16 11.43.36_1754856952309.jpg";
import geothermalImage from "@assets/IMG_20160820_124506080_HDR_1754857084439.jpg";

export const projectImages = {
  "energia-solar": solarInstallImage,
  "almacenamiento": batterySystemImage,
  "solar-termica": solarThermalImage,
  "geotermica": geothermalImage,
  "sistema-combinado": solarInstallImage,
  "monitorizacion": batterySystemImage,
  "infraestructura-it": batterySystemImage,
};

export function getProjectImage(category: string): string {
  return projectImages[category as keyof typeof projectImages] || solarInstallImage;
}