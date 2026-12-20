// Google Places Autocomplete + validação de endereço
window.ForestMaps = (function () {
  let autocomplete = null;
  let placeData = null; // { formatted, street, number, neighborhood, city, state, lat, lng, placeId }
  let ready = false;
  let inputEl = null;

  function getCfg() {
    return window.FOREST_CONFIG || {};
  }

  function isEnabled() {
    return Boolean(getCfg().googleMapsApiKey);
  }

  function getPlace() {
    return placeData;
  }

  function isValidated() {
    return Boolean(placeData && placeData.placeId);
  }

  function clearPlace() {
    placeData = null;
    const badge = document.getElementById("endereco-validado");
    if (badge) {
      badge.hidden = true;
      badge.classList.remove("ok", "warn");
    }
  }

  function setValidatedUI(ok, text) {
    const badge = document.getElementById("endereco-validado");
    if (!badge) return;
    badge.hidden = false;
    badge.classList.toggle("ok", ok);
    badge.classList.toggle("warn", !ok);
    badge.textContent = text;
  }

  function fillFieldsFromPlace(place) {
    if (!place || !place.address_components) return null;

    const comps = {};
    place.address_components.forEach(function (c) {
      c.types.forEach(function (t) {
        comps[t] = c.long_name;
      });
    });

    const street = comps.route || "";
    const number = comps.street_number || "";
    const neighborhood =
      comps.sublocality_level_1 ||
      comps.sublocality ||
      comps.neighborhood ||
      "";
    const city =
      comps.administrative_area_level_2 ||
      comps.locality ||
      comps.administrative_area_level_1 ||
      "";
    const state = comps.administrative_area_level_1 || "";
    const postal = comps.postal_code || "";

    const streetLine = [street, number].filter(Boolean).join(", ");
    const fullStreet = [streetLine, neighborhood].filter(Boolean).join(" — ");

    placeData = {
      formatted: place.formatted_address || fullStreet,
      street: fullStreet || place.formatted_address || "",
      number: number,
      neighborhood: neighborhood,
      city: city,
      state: state,
      postal: postal,
      lat: place.geometry && place.geometry.location
        ? place.geometry.location.lat()
        : null,
      lng: place.geometry && place.geometry.location
        ? place.geometry.location.lng()
        : null,
      placeId: place.place_id || "",
    };

    const rua = document.getElementById("endereco-rua");
    const cidade = document.getElementById("endereco-cidade");
    if (rua) rua.value = placeData.street;
    if (cidade && placeData.city) cidade.value = placeData.city;

    setValidatedUI(true, "✓ Endereço validado pelo Google Maps");
    return placeData;
  }

  function initAutocomplete(input) {
    if (!isEnabled() || !window.google || !window.google.maps || !window.google.maps.places) {
      return false;
    }
    inputEl = input;
    const cfg = getCfg();
    const bounds = cfg.mapsBounds || {};
    const center = new google.maps.LatLng(
      bounds.lat || -23.9618,
      bounds.lng || -46.3322
    );
    const radius = (bounds.radiusKm || 25) * 1000;
    const circle = new google.maps.Circle({ center: center, radius: radius });

    autocomplete = new google.maps.places.Autocomplete(input, {
      componentRestrictions: { country: cfg.mapsCountry || "br" },
      fields: ["address_components", "formatted_address", "geometry", "place_id", "name"],
      types: ["address"],
      bounds: circle.getBounds(),
      strictBounds: false,
    });

    autocomplete.addListener("place_changed", function () {
      const place = autocomplete.getPlace();
      if (!place || !place.geometry) {
        clearPlace();
        setValidatedUI(false, "Selecione um endereço da lista do Google");
        return;
      }
      fillFieldsFromPlace(place);
    });

    // Se o usuário digitar manualmente, invalida até escolher da lista
    input.addEventListener("input", function () {
      if (placeData && input.value !== placeData.street) {
        clearPlace();
        setValidatedUI(false, "Selecione o endereço sugerido pelo Google");
      }
    });

    ready = true;
    return true;
  }

  function loadScript() {
    return new Promise(function (resolve, reject) {
      if (!isEnabled()) {
        resolve(false);
        return;
      }
      if (window.google && window.google.maps && window.google.maps.places) {
        resolve(true);
        return;
      }
      const key = getCfg().googleMapsApiKey;
      const existing = document.querySelector("script[data-forest-maps]");
      if (existing) {
        existing.addEventListener("load", function () {
          resolve(true);
        });
        return;
      }
      const s = document.createElement("script");
      s.src =
        "https://maps.googleapis.com/maps/api/js?key=" +
        encodeURIComponent(key) +
        "&libraries=places&language=pt-BR&region=BR";
      s.async = true;
      s.defer = true;
      s.dataset.forestMaps = "1";
      s.onload = function () {
        resolve(true);
      };
      s.onerror = function () {
        reject(new Error("Falha ao carregar Google Maps"));
      };
      document.head.appendChild(s);
    });
  }

  function setup() {
    const input = document.getElementById("endereco-rua");
    if (!input) return Promise.resolve(false);
    if (!isEnabled()) {
      // Modo manual gratuito — sem aviso de erro
      const badge = document.getElementById("endereco-validado");
      if (badge) {
        badge.hidden = true;
        badge.classList.remove("ok", "warn");
        badge.textContent = "";
      }
      return Promise.resolve(false);
    }
    return loadScript()
      .then(function (ok) {
        if (!ok) return false;
        return initAutocomplete(input);
      })
      .catch(function () {
        setValidatedUI(false, "Não foi possível carregar o Google Maps — use o endereço manual");
        return false;
      });
  }

  return {
    setup: setup,
    isEnabled: isEnabled,
    isValidated: isValidated,
    getPlace: getPlace,
    clearPlace: clearPlace,
  };
})();
