import fordRanger from './categories/ford-ranger.json';
import fordRangerRaptor from './categories/ford-ranger-raptor.json';
import fordEverest from './categories/ford-everest.json';
import fordTerritory from './categories/ford-territory.json';
import fordTransit from './categories/ford-transit.json';
import fordMustangMachE from './categories/ford-mustang-mach-e.json';

const safeArray = (arr) => (Array.isArray(arr) ? arr : []);

export const allVehiclesAdmin = [
  ...safeArray(fordRanger),
  ...safeArray(fordRangerRaptor),
  ...safeArray(fordEverest),
  ...safeArray(fordTerritory),
  ...safeArray(fordTransit),
  ...safeArray(fordMustangMachE)
];

export const allVehicles = allVehiclesAdmin.filter((v) => !v?.isHidden);
