import { ROLES } from './roles';
import { PERMISSIONS_SLUG } from './status-types';

export const PAGINATION = {
  page: 1,
  limit: 10,
};

export const PASSWORDREGEX =
  /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,30}$/i;

export const PhoneNumberRegex = /^\+?1?\s?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;

export const filterOption = (
  input: string,
  option?: { label: string; value: string }
) => (option?.label ?? '').toLowerCase().startsWith(input.toLowerCase());

export const handleNumberFormat = (
  e: React.ChangeEvent<HTMLInputElement>,
  sign?: string
) => {
  if (e?.target?.value) {
    let value = e.target.value;

    // Remove all non-digit characters
    value = value.replace(/\D/g, '');

    // Format the number with commas
    value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    if (sign) {
      return (e.target.value = `${sign} ${value}`);
    }
    // Set the formatted value back to the input
    e.target.value = value;
  }
};

export function formatStringWithCommas(numberString: string | number) {
  return numberString.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export const createSdiQueryParam = (selectedSdiArray: any) => {
  // Map the array values to query parameters and join them with &
  const sdiParams = selectedSdiArray
    .map((sdi: string) => `sdi=${encodeURIComponent(sdi)}`)
    .join('&');
  return sdiParams;
};

export const createServiceQueryParam = (selectedServiceArray: any) => {
  // Map the array values to query parameters and join them with &
  const sdiParams = selectedServiceArray
    .map((service: string) => `service=${encodeURIComponent(service)}`)
    .join('&');
  return sdiParams;
};

export const validatePermission = (
  value: [{ permission: [{ slug: PERMISSIONS_SLUG }] }],
  type: PERMISSIONS_SLUG,
  user?: ROLES | ''
) => {
  if (user === null || user === '') {
    return true;
  } else if (value?.length > 0) {
    const validate = value[0]?.permission?.some((i) => i?.slug === type);

    return validate;
  }
};

export const locationObj = (locationState: any[]) => {
  const result: any[] = [];

  locationState.forEach((item: any) => {
    let countryObj = result.find((c: any) => c.country === item[`country`]);

    // If the country doesn't exist, create it
    if (!countryObj) {
      countryObj = { country: item[`country`], states: [] };
      result.push(countryObj);
    }

    let stateObj = countryObj.states.find(
      (s: any) => s.state === item[`state`]
    );

    // If the state doesn't exist within the country, create it
    if (!stateObj) {
      stateObj = {
        state: item[`state`],
        cities: [],
      };
      countryObj.states.push(stateObj);
    }

    // Add the city to the state if it exists
    const city = item[`city`]?.length > 0 ? item[`city`] : item[`state`];

    if (!stateObj.cities.includes(city)) {
      stateObj.cities.push(city);
    }
  });

  return result;
};

export const flattenLocationData = (locationData: any, form: any) => {
  const result: any[] = [];

  let index = 0;

  locationData?.countries?.forEach((country: any) => {
    country.states.forEach((state: any) => {
      state.cities.forEach((city: any) => {
        const flattenedObject: any = {};
        form.setFieldValue(`country_${index}`, country.country);
        form.setFieldValue(`state_${index}`, state.state);
        form.setFieldValue(`city_${index}`, city);
        flattenedObject[`id`] = Math.random() * 1000;
        flattenedObject[`country`] = country.country;
        flattenedObject[`state`] = state.state;
        if (city !== state.state) {
          flattenedObject[`city`] = city;
        }
        if (city === state.state) {
          flattenedObject[`noCity`] = true;
        }
        result.push(flattenedObject);
        index++;
      });
    });
  });

  return result;
};
