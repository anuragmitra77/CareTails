import { useState } from 'react';

export function useLocation() {
  const [location, setLocation] = useState('');

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(
            `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`
          );
        },
        () => alert('Unable to detect location')
      );
    } else {
      alert('Geolocation not available');
    }
  };

  return { location, setLocation, detectLocation };
}
