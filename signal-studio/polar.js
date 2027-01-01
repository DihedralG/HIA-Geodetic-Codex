// Atlas 009 — dated astronomical circles are separate from reported candidates.
(function(D){
D.version="1.0";
D.atlases.push({"id":"PC9","name":"Polar circles · Arctic & Antarctic","axis":"latitude","center_arcminutes":3860,"centerlines_arcminutes":[3860,-3880,3993.854003702101,-3993.854003702101],"anchors":[{"id":"V","label":"64°20′N · candidate","arcminutes":3860,"status":"Reported candidate, not independently verified"},{"id":"W","label":"64°40′S · candidate","arcminutes":-3880,"status":"Reported candidate, not independently verified"},{"id":"X","label":"2027 mean Arctic Circle","arcminutes":3993.854003702101,"status":"Astronomical mean reference, IAU 2006; not candidate"},{"id":"Y","label":"2027 mean Antarctic Circle","arcminutes":-3993.854003702101,"status":"Astronomical mean reference, IAU 2006; not candidate"}]});
D.polar_geometry={
  "epoch": "2027-01-01 12:00 TT",
  "julian_centuries": 0.27000684462696783,
  "mean_obliquity_deg": 23.435766604964975,
  "polar_latitude_deg": 66.56423339503502,
  "source": "https://iers-conventions.obspm.fr/content/chapter5/icc5.pdf",
  "method": "IAU 2006 mean obliquity, IERS eq. 5.40; ideal geometric circle, no nutation/refraction",
  "candidate_separations": [
    {
      "id": "V",
      "arcmin": 133.85400370210135,
      "meridional_km": 248.74363652899154
    },
    {
      "id": "W",
      "arcmin": 113.85400370210078,
      "meridional_km": 211.58196021765414
    }
  ],
  "range": {
    "obliquity_min": 22.1,
    "obliquity_max": 24.5,
    "polar_latitude_min": 65.5,
    "polar_latitude_max": 67.9
  },
  "crossings": [
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -72.66666666666667,
      "meridian_id": "M-4360",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -72.66666666666667,
      "meridian_id": "M-4360",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -72.66666666666667,
      "meridian_id": "M-4360",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -72.66666666666667,
      "meridian_id": "M-4360",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -132.33333333333334,
      "meridian_id": "M-7940",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -132.33333333333334,
      "meridian_id": "M-7940",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -132.33333333333334,
      "meridian_id": "M-7940",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -132.33333333333334,
      "meridian_id": "M-7940",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 107.33333333333333,
      "meridian_id": "M6440",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 107.33333333333333,
      "meridian_id": "M6440",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 107.33333333333333,
      "meridian_id": "M6440",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 107.33333333333333,
      "meridian_id": "M6440",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -132,
      "meridian_id": "M-7920",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -132,
      "meridian_id": "M-7920",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -132,
      "meridian_id": "M-7920",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -132,
      "meridian_id": "M-7920",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -133,
      "meridian_id": "M-7980",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -133,
      "meridian_id": "M-7980",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -133,
      "meridian_id": "M-7980",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -133,
      "meridian_id": "M-7980",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -73,
      "meridian_id": "M-4380",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -73,
      "meridian_id": "M-4380",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -73,
      "meridian_id": "M-4380",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -73,
      "meridian_id": "M-4380",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 107.66666666666667,
      "meridian_id": "M6460",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 107.66666666666667,
      "meridian_id": "M6460",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 107.66666666666667,
      "meridian_id": "M6460",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 107.66666666666667,
      "meridian_id": "M6460",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -72,
      "meridian_id": "M-4320",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -72,
      "meridian_id": "M-4320",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -72,
      "meridian_id": "M-4320",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -72,
      "meridian_id": "M-4320",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -12,
      "meridian_id": "M-720",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -12,
      "meridian_id": "M-720",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -12,
      "meridian_id": "M-720",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -12,
      "meridian_id": "M-720",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 48,
      "meridian_id": "M2880",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 48,
      "meridian_id": "M2880",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 48,
      "meridian_id": "M2880",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 48,
      "meridian_id": "M2880",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 108,
      "meridian_id": "M6480",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 108,
      "meridian_id": "M6480",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 108,
      "meridian_id": "M6480",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 108,
      "meridian_id": "M6480",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 168,
      "meridian_id": "M10080",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 168,
      "meridian_id": "M10080",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 168,
      "meridian_id": "M10080",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 168,
      "meridian_id": "M10080",
      "lattice_family": "60° row 1",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -72.33333333333333,
      "meridian_id": "M-4340",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -72.33333333333333,
      "meridian_id": "M-4340",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -72.33333333333333,
      "meridian_id": "M-4340",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -72.33333333333333,
      "meridian_id": "M-4340",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -12.333333333333334,
      "meridian_id": "M-740",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -12.333333333333334,
      "meridian_id": "M-740",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -12.333333333333334,
      "meridian_id": "M-740",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -12.333333333333334,
      "meridian_id": "M-740",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 47.666666666666664,
      "meridian_id": "M2860",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 47.666666666666664,
      "meridian_id": "M2860",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 47.666666666666664,
      "meridian_id": "M2860",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 47.666666666666664,
      "meridian_id": "M2860",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 167.66666666666666,
      "meridian_id": "M10060",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 167.66666666666666,
      "meridian_id": "M10060",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 167.66666666666666,
      "meridian_id": "M10060",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 167.66666666666666,
      "meridian_id": "M10060",
      "lattice_family": "60° row 2",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -132.66666666666666,
      "meridian_id": "M-7960",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -132.66666666666666,
      "meridian_id": "M-7960",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -132.66666666666666,
      "meridian_id": "M-7960",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -132.66666666666666,
      "meridian_id": "M-7960",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -12.666666666666666,
      "meridian_id": "M-760",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -12.666666666666666,
      "meridian_id": "M-760",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -12.666666666666666,
      "meridian_id": "M-760",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -12.666666666666666,
      "meridian_id": "M-760",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 47.333333333333336,
      "meridian_id": "M2840",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 47.333333333333336,
      "meridian_id": "M2840",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 47.333333333333336,
      "meridian_id": "M2840",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 47.333333333333336,
      "meridian_id": "M2840",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 167.33333333333334,
      "meridian_id": "M10040",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 167.33333333333334,
      "meridian_id": "M10040",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 167.33333333333334,
      "meridian_id": "M10040",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 167.33333333333334,
      "meridian_id": "M10040",
      "lattice_family": "60° row 3",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": -13,
      "meridian_id": "M-780",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": -13,
      "meridian_id": "M-780",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": -13,
      "meridian_id": "M-780",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": -13,
      "meridian_id": "M-780",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 47,
      "meridian_id": "M2820",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 47,
      "meridian_id": "M2820",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 47,
      "meridian_id": "M2820",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 47,
      "meridian_id": "M2820",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 107,
      "meridian_id": "M6420",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 107,
      "meridian_id": "M6420",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 107,
      "meridian_id": "M6420",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 107,
      "meridian_id": "M6420",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "V",
      "latitude": 64.33333333333333,
      "longitude": 167,
      "meridian_id": "M10020",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "W",
      "latitude": -64.66666666666667,
      "longitude": 167,
      "meridian_id": "M10020",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "X",
      "latitude": 66.56423339503502,
      "longitude": 167,
      "meridian_id": "M10020",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    },
    {
      "anchor": "Y",
      "latitude": -66.56423339503502,
      "longitude": 167,
      "meridian_id": "M10020",
      "lattice_family": "60° row 4",
      "status": "Geometry only; not a surveyed or archaeological crossing"
    }
  ]
};
D.archaeology.push(...[
  {
    "id": "PC001",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Þingvellir",
    "region": "Iceland",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": 64.25380555555556,
    "lon": -21.03725,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Historic assembly / cultural landscape",
    "chronology": "930–1798 CE assembly",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Þingvallavatn lake",
    "geology": "Mid-Atlantic ridge rift",
    "observation": "Historic parliamentary meeting landscape in a tectonic rift.",
    "limit": "Property reference is not an exact meeting-site point or ancient rift survey.",
    "coordinate_source": "https://whc.unesco.org/en/list/1152/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/1152/",
    "offset": -0.07952777777776987,
    "arcmin": -4.771666666666192,
    "meridional_km": 8.865905383184215,
    "band": "Core",
    "nearest_anchor": "V",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -0.07952777777776987,
        "arcmin": -4.771666666666192,
        "meridional_km": 8.865905383184215,
        "band": "Core"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 128.92047222222223,
        "arcmin": 7735.2283333333335,
        "meridional_km": 14302.323919969378,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -2.310427839479459,
        "arcmin": -138.62567036876754,
        "meridional_km": 257.6095419121758,
        "band": "Regional"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 130.81803895059056,
        "arcmin": 7849.082337035434,
        "meridional_km": 14513.905880078672,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "64.25380555555556, -21.03725 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC002",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "White Sea petroglyphs",
    "region": "Karelia, Russia",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": 64.49141944444445,
    "lon": 34.67060277777777,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Neolithic rock art",
    "chronology": "~6–7 ka",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "White Sea coastal / river landscape",
    "geology": "Bedrock carvings",
    "observation": "UNESCO lists thousands of carvings in the White Sea component.",
    "limit": "Component reference only; motifs and dates require panel-level documentation.",
    "coordinate_source": "https://whc.unesco.org/en/list/1654/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/1654/",
    "offset": 0.1580861111111176,
    "arcmin": 9.485166666667055,
    "meridional_km": 17.62402316584273,
    "band": "Core",
    "nearest_anchor": "V",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 0.1580861111111176,
        "arcmin": 9.485166666667055,
        "meridional_km": 17.62402316584273,
        "band": "Core"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 129.15808611111112,
        "arcmin": 7749.485166666667,
        "meridional_km": 14328.81384850405,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -2.0728139505905716,
        "arcmin": -124.3688370354343,
        "meridional_km": 231.11961336314891,
        "band": "Regional"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 131.05565283947948,
        "arcmin": 7863.3391703687685,
        "meridional_km": 14540.395808613599,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "64.49141944444445, 34.67060277777777 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC003",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Lake Onega petroglyphs",
    "region": "Karelia, Russia",
    "layer": "archaeology",
    "role": "Comparison",
    "lat": 61.72989722222223,
    "lon": 36.01263888888889,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Neolithic rock art",
    "chronology": "~6–7 ka",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Lake Onega",
    "geology": "Bedrock carvings",
    "observation": "Related serial property component for regional contrast.",
    "limit": "Same heritage property; not independent sampling or shared origin evidence.",
    "coordinate_source": "https://whc.unesco.org/en/list/1654/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/1654/",
    "offset": -2.603436111111101,
    "arcmin": -156.20616666666606,
    "meridional_km": 290.1843201417891,
    "band": "Extended",
    "nearest_anchor": "V",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -2.603436111111101,
        "arcmin": -156.20616666666606,
        "meridional_km": 290.1843201417891,
        "band": "Extended"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 126.39656388888889,
        "arcmin": 7583.793833333333,
        "meridional_km": 14021.005505371875,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -4.83433617281279,
        "arcmin": -290.06017036876744,
        "meridional_km": 538.9279566707811,
        "band": "Extended"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 128.29413061725725,
        "arcmin": 7697.647837035435,
        "meridional_km": 14232.5874654793,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "61.72989722222223, 36.01263888888889 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC004",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Solovetsky Island",
    "region": "White Sea, Russia",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": 65.08333333333333,
    "lon": 35.666666666666664,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Historic monastery / archaeological landscape",
    "chronology": "Monastery founded 1430s; earlier occupation",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "White Sea archipelago",
    "geology": "Glacial island landscape",
    "observation": "Historic complex and prehistoric traces in the archipelago.",
    "limit": "UNESCO island component reference, not labyrinth location; longitude 35°40′E is rounded property metadata.",
    "coordinate_source": "https://whc.unesco.org/en/list/632/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/632/",
    "offset": 0.75,
    "arcmin": 45,
    "meridional_km": 83.61614417955522,
    "band": "Regional",
    "nearest_anchor": "V",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 0.75,
        "arcmin": 45,
        "meridional_km": 83.61614417955522,
        "band": "Regional"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 129.75,
        "arcmin": 7785,
        "meridional_km": 14394.805969482692,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -1.4809000617016892,
        "arcmin": -88.85400370210135,
        "meridional_km": 165.12749234943638,
        "band": "Regional"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 131.64756672836836,
        "arcmin": 7898.854003702101,
        "meridional_km": 14606.387929592947,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "65.08333333333333, 35.666666666666664 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC005",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Aasivissuit–Nipisat",
    "region": "West Greenland",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": 67.06393055555556,
    "lon": -51.43320555555555,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Inuit hunting cultural landscape",
    "chronology": "~4,200 years of cultural history",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Fjords, lakes, ice margin",
    "geology": "Glaciated landscape",
    "observation": "Hunting and travel landscape from ice sheet to sea.",
    "limit": "Vast property reference, not individual archaeological features.",
    "coordinate_source": "https://whc.unesco.org/en/list/1557/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/1557/",
    "offset": 0.49969716052054025,
    "arcmin": 29.981829631232415,
    "meridional_km": 55.725813643568074,
    "band": "Core",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 2.7305972222222294,
        "arcmin": 163.83583333333377,
        "meridional_km": 304.4694501725598,
        "band": "Extended"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 131.73059722222223,
        "arcmin": 7903.8358333333335,
        "meridional_km": 14615.659275365791,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 0.49969716052054025,
        "arcmin": 29.981829631232415,
        "meridional_km": 55.725813643568074,
        "band": "Core"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 133.6281639505906,
        "arcmin": 8017.689837035436,
        "meridional_km": 14827.241235479123,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "67.06393055555556, -51.43320555555555 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC006",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Laponian Area",
    "region": "Northern Sweden",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": 67.33332999999999,
    "lon": 17.58333,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Sámi cultural landscape",
    "chronology": "Long-term land use; living heritage",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Glacial lakes and mountain rivers",
    "geology": "Glacial terrain",
    "observation": "Living Sámi reindeer herding landscape and natural heritage.",
    "limit": "Large property; not a dated archaeological point.",
    "coordinate_source": "https://whc.unesco.org/en/list/774/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/774/",
    "offset": 0.7690966049649717,
    "arcmin": 46.1457962978983,
    "meridional_km": 85.77048210231995,
    "band": "Regional",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 2.999996666666661,
        "arcmin": 179.99979999999965,
        "meridional_km": 334.51411863131165,
        "band": "Extended"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 131.99999666666668,
        "arcmin": 7919.9998000000005,
        "meridional_km": 14645.703943810546,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 0.7690966049649717,
        "arcmin": 46.1457962978983,
        "meridional_km": 85.77048210231995,
        "band": "Regional"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 133.897563395035,
        "arcmin": 8033.853803702101,
        "meridional_km": 14857.285903924396,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "67.33332999999999, 17.58333 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC007",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Alta / Hjemmeluft",
    "region": "Finnmark, Norway",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": 69.94753055555556,
    "lon": 23.186869444444444,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Rock art",
    "chronology": "Multi-period prehistoric carvings",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Altafjord",
    "geology": "Exposed rock surfaces",
    "observation": "Public UNESCO component of the Alta rock art property.",
    "limit": "Do not infer a date from its present latitude or match motifs without coding.",
    "coordinate_source": "https://whc.unesco.org/en/list/352/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/352/",
    "offset": 3.3832971605205415,
    "arcmin": 202.9978296312325,
    "meridional_km": 377.36943492627415,
    "band": "Extended",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 5.614197222222231,
        "arcmin": 336.85183333333384,
        "meridional_km": 626.1130714552667,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 134.61419722222223,
        "arcmin": 8076.851833333334,
        "meridional_km": 14937.302896511876,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 3.3832971605205415,
        "arcmin": 202.9978296312325,
        "meridional_km": 377.36943492627415,
        "band": "Extended"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 136.5117639505906,
        "arcmin": 8190.705837035435,
        "meridional_km": 15148.884856631727,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "69.94753055555556, 23.186869444444444 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC008",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Kujataa / Qassiarsuk",
    "region": "South Greenland",
    "layer": "archaeology",
    "role": "Comparison",
    "lat": 61.16444444444444,
    "lon": -45.59805555555556,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Norse and Inuit farming landscape",
    "chronology": "10th–15th c.; 18th c.–present",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Fjord and ice margin",
    "geology": "Glacial landscape",
    "observation": "Two distinct farming traditions in a sub-Arctic landscape.",
    "limit": "No assumption of cultural continuity between periods.",
    "coordinate_source": "https://whc.unesco.org/en/list/1536/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/1536/",
    "offset": -3.168888888888887,
    "arcmin": -190.1333333333332,
    "meridional_km": 353.1964059605101,
    "band": "Extended",
    "nearest_anchor": "V",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -3.168888888888887,
        "arcmin": -190.1333333333332,
        "meridional_km": 353.1964059605101,
        "band": "Extended"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 125.83111111111111,
        "arcmin": 7549.866666666667,
        "meridional_km": 13957.993419591228,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -5.399788950590576,
        "arcmin": -323.98733703543456,
        "meridional_km": 601.9400424895022,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 127.72867783947946,
        "arcmin": 7663.720670368768,
        "meridional_km": 14169.575379698435,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "61.16444444444444, -45.59805555555556 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC009",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Cape Krusenstern",
    "region": "Alaska",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": 67.4044138888889,
    "lon": -163.48726666666664,
    "scope": "Arctic Council assessment broad monument reference (Google Earth, not excavation)",
    "kind": "Coastal archaeological landscape",
    "chronology": "Holocene",
    "confidence": "High documented cultural sequence; broad coordinate",
    "hydrology": "Chukchi Sea beach ridges",
    "geology": "Prograding beach ridges",
    "observation": "Archaeological district includes successive coastal ridges.",
    "limit": "Coordinate is regional, no individual find location.",
    "coordinate_source": "https://oaarchive.arctic-council.org/bitstream/handle/11374/50/Assessment%20of%20Cultural_heritage_Monuments%20and%20Sites%20in%20the%20Arctic.pdf?isAllowed=y&sequence=1",
    "evidence_source": "https://oaarchive.arctic-council.org/bitstream/handle/11374/50/Assessment%20of%20Cultural_heritage_Monuments%20and%20Sites%20in%20the%20Arctic.pdf?isAllowed=y&sequence=1",
    "offset": 0.8401804938538788,
    "arcmin": 50.41082963123273,
    "meridional_km": 93.69825478752533,
    "band": "Regional",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 3.071080555555568,
        "arcmin": 184.26483333333408,
        "meridional_km": 342.441891316517,
        "band": "Extended"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 132.07108055555557,
        "arcmin": 7924.2648333333345,
        "meridional_km": 14653.63171649211,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 0.8401804938538788,
        "arcmin": 50.41082963123273,
        "meridional_km": 93.69825478752533,
        "band": "Regional"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 133.96864728392393,
        "arcmin": 8038.118837035436,
        "meridional_km": 14865.213676606083,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "67.4044138888889, -163.48726666666664 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC010",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Ivvavik / Vuntut / Qikiqtaruk",
    "region": "Yukon, Canada",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": 68,
    "lon": -139.5,
    "scope": "UNESCO tentative-list rounded multi-park reference",
    "kind": "Beringian cultural and paleontological landscape",
    "chronology": "Pleistocene and Holocene; living Indigenous history",
    "confidence": "High documented regional context",
    "hydrology": "Old Crow Flats and Beaufort Sea",
    "geology": "Beringian refugium",
    "observation": "Tentative-list landscape contains cultural and paleontological deposits.",
    "limit": "Not inscribed; broad regional reference and not an excavation.",
    "coordinate_source": "https://whc.unesco.org/en/tentativelists/1939",
    "evidence_source": "https://whc.unesco.org/en/tentativelists/1939",
    "offset": 1.4357666049649822,
    "arcmin": 86.14599629789893,
    "meridional_km": 160.12493748591464,
    "band": "Regional",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 3.6666666666666714,
        "arcmin": 220.00000000000028,
        "meridional_km": 408.86857401490636,
        "band": "Extended"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 132.66666666666669,
        "arcmin": 7960.000000000001,
        "meridional_km": 14720.058399160556,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 1.4357666049649822,
        "arcmin": 86.14599629789893,
        "meridional_km": 160.12493748591464,
        "band": "Regional"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 134.56423339503502,
        "arcmin": 8073.854003702101,
        "meridional_km": 14931.64035927573,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "68, -139.5 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC011",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Trail Creek Caves",
    "region": "Seward Peninsula, Alaska",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": null,
    "lon": null,
    "scope": "Unplotted: no verified public point in this pass",
    "kind": "Regional archaeological / environmental context",
    "chronology": "Late Pleistocene / early Holocene",
    "confidence": "Documented context; location unresolved",
    "hydrology": "Drainage caves",
    "geology": "Limestone caves",
    "observation": "NPS identifies this as a key Paleoarctic site; sensitive cave positions intentionally omitted.",
    "limit": "No precise point; excluded from spatial calculations.",
    "coordinate_source": null,
    "evidence_source": "https://www.nps.gov/bela/learn/historyculture/the-paleoarctic-tradition.htm",
    "offset": null,
    "arcmin": null,
    "meridional_km": null,
    "band": "No point",
    "nearest_anchor": null,
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "Not established / withheld"
  },
  {
    "id": "PC012",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Onion Portage",
    "region": "Kobuk River, Alaska",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": null,
    "lon": null,
    "scope": "Unplotted: no verified public point in this pass",
    "kind": "Regional archaeological / environmental context",
    "chronology": "Paleoarctic and later occupation",
    "confidence": "Documented context; location unresolved",
    "hydrology": "Kobuk River",
    "geology": "Riverine deposits",
    "observation": "NPS identifies it as a key site for Paleoarctic chronology.",
    "limit": "No precise point; excluded from spatial calculations.",
    "coordinate_source": null,
    "evidence_source": "https://www.nps.gov/bela/learn/historyculture/the-paleoarctic-tradition.htm",
    "offset": null,
    "arcmin": null,
    "meridional_km": null,
    "band": "No point",
    "nearest_anchor": null,
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "Not established / withheld"
  },
  {
    "id": "PC013",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Ipiutak",
    "region": "Point Hope, Alaska",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": null,
    "lon": null,
    "scope": "Unplotted: no verified public point in this pass",
    "kind": "Regional archaeological / environmental context",
    "chronology": "Early Common Era",
    "confidence": "Documented context; location unresolved",
    "hydrology": "Chukchi Sea beach ridges",
    "geology": "Coastal deposits",
    "observation": "NPS documents hundreds of precontact house ruins.",
    "limit": "No precise point; excluded from spatial calculations.",
    "coordinate_source": null,
    "evidence_source": "https://home.nps.gov/places/ipiutak-site.htm",
    "offset": null,
    "arcmin": null,
    "meridional_km": null,
    "band": "No point",
    "nearest_anchor": null,
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "Not established / withheld"
  },
  {
    "id": "PC014",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Qikiqtan / Kekerten",
    "region": "Nunavut, Canada",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": null,
    "lon": null,
    "scope": "Unplotted: no verified public point in this pass",
    "kind": "Regional archaeological / environmental context",
    "chronology": "19th-century whaling and Inuit history",
    "confidence": "Documented context; location unresolved",
    "hydrology": "Cumberland Sound",
    "geology": "Island shoreline",
    "observation": "Territorial park preserves Inuit and whaling history; no burial coordinates.",
    "limit": "No precise point; excluded from spatial calculations.",
    "coordinate_source": null,
    "evidence_source": "https://nunavutparks.com/nunavut_parks/qikiqtan-territorial-park/",
    "offset": null,
    "arcmin": null,
    "meridional_km": null,
    "band": "No point",
    "nearest_anchor": null,
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "Not established / withheld"
  },
  {
    "id": "PC016",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Várjjat Siida",
    "region": "Varanger, Norway",
    "layer": "archaeology",
    "role": "Inventory",
    "lat": null,
    "lon": null,
    "scope": "Unplotted: no verified public point in this pass",
    "kind": "Regional archaeological / environmental context",
    "chronology": "Postglacial prehistoric through historic Sámi land use",
    "confidence": "Documented context; location unresolved",
    "hydrology": "Barents Sea coast",
    "geology": "Coastal landscape",
    "observation": "Tentative-list landscape includes hunting systems and cultural remains; comparison, not confirmed shared origin.",
    "limit": "No precise point; excluded from spatial calculations.",
    "coordinate_source": null,
    "evidence_source": "https://whc.unesco.org/en/tentativelists/6881/",
    "offset": null,
    "arcmin": null,
    "meridional_km": null,
    "band": "No point",
    "nearest_anchor": null,
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "Not established / withheld"
  }
]);
D.environment.push(...[
  {
    "id": "PC015",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Auyuittuq",
    "region": "Baffin Island, Canada",
    "layer": "environment",
    "role": "Inventory",
    "lat": null,
    "lon": null,
    "scope": "Unplotted: no verified public point in this pass",
    "kind": "Regional archaeological / environmental context",
    "chronology": "Glacial landscape; present",
    "confidence": "Documented context; location unresolved",
    "hydrology": "Fjords / Akshayuk Pass",
    "geology": "Glaciated mountains",
    "observation": "Park straddles the Arctic Circle; no single point represents the landscape.",
    "limit": "No precise point; excluded from spatial calculations.",
    "coordinate_source": null,
    "evidence_source": "https://www.pc.gc.ca/-/media/WET4/voyage-travel/region/2018-guides-PDFs/PAP_7232_Vacation_Planner_NORTH_EN_WCAG.pdf",
    "offset": null,
    "arcmin": null,
    "meridional_km": null,
    "band": "No point",
    "nearest_anchor": null,
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "Not established / withheld"
  },
  {
    "id": "PC017",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "High Coast",
    "region": "Sweden",
    "layer": "environment",
    "role": "Inventory",
    "lat": 63,
    "lon": 18.5,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Postglacial uplift landscape",
    "chronology": "Deglaciation to present",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Bothnian Sea",
    "geology": "Raised shorelines",
    "observation": "World Heritage landscape illustrates glacial isostatic adjustment.",
    "limit": "Uplift is local relative sea-level change; do not infer latitude displacement.",
    "coordinate_source": "https://whc.unesco.org/en/list/898/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/898/",
    "offset": -1.3333333333333286,
    "arcmin": -79.99999999999972,
    "meridional_km": 148.62950734775208,
    "band": "Regional",
    "nearest_anchor": "V",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -1.3333333333333286,
        "arcmin": -79.99999999999972,
        "meridional_km": 148.62950734775208,
        "band": "Regional"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 127.66666666666667,
        "arcmin": 7660,
        "meridional_km": 14162.560318082946,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -3.564233395035018,
        "arcmin": -213.85400370210107,
        "meridional_km": 397.373143876744,
        "band": "Extended"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 129.56423339503502,
        "arcmin": 7773.854003702101,
        "meridional_km": 14374.14227819111,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "63, 18.5 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC018",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Kvarken Archipelago — Zone A",
    "region": "Finland",
    "layer": "environment",
    "role": "Inventory",
    "lat": 63.3,
    "lon": 21.3,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Postglacial uplift landscape",
    "chronology": "Deglaciation to present",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Bothnian Sea",
    "geology": "Glacial moraines and emerging land",
    "observation": "Shallow archipelago demonstrates ongoing emergence.",
    "limit": "Same serial property as High Coast; not independent causal sample.",
    "coordinate_source": "https://whc.unesco.org/en/list/898/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/898/",
    "offset": -1.0333333333333314,
    "arcmin": -61.999999999999886,
    "meridional_km": 115.19029661804969,
    "band": "Regional",
    "nearest_anchor": "V",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -1.0333333333333314,
        "arcmin": -61.999999999999886,
        "meridional_km": 115.19029661804969,
        "band": "Regional"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 127.96666666666667,
        "arcmin": 7678,
        "meridional_km": 14195.99952879359,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -3.2642333950350206,
        "arcmin": -195.85400370210124,
        "meridional_km": 363.9339331470414,
        "band": "Extended"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 129.864233395035,
        "arcmin": 7791.8540037021,
        "meridional_km": 14407.581488901995,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "63.3, 21.3 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC019",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Surtsey",
    "region": "Iceland",
    "layer": "environment",
    "role": "Comparison",
    "lat": 63.30305555555555,
    "lon": -20.602222222222224,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Volcanic island",
    "chronology": "1963–1967 eruption",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "North Atlantic",
    "geology": "Volcanic island",
    "observation": "New island formed in documented modern eruption.",
    "limit": "Natural land-building control, not an ancient cultural site.",
    "coordinate_source": "https://whc.unesco.org/en/list/1267/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/1267/",
    "offset": -1.0302777777777763,
    "arcmin": -61.81666666666658,
    "meridional_km": 114.84970474538919,
    "band": "Regional",
    "nearest_anchor": "V",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -1.0302777777777763,
        "arcmin": -61.81666666666658,
        "meridional_km": 114.84970474538919,
        "band": "Regional"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 127.96972222222223,
        "arcmin": 7678.183333333334,
        "meridional_km": 14196.340120666056,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -3.2611778394794655,
        "arcmin": -195.67067036876793,
        "meridional_km": 363.5933412743809,
        "band": "Extended"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 129.86728895059056,
        "arcmin": 7792.037337035434,
        "meridional_km": 14407.922080774459,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "63.30305555555555, -20.602222222222224 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC020",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Ilulissat Icefjord",
    "region": "West Greenland",
    "layer": "environment",
    "role": "Inventory",
    "lat": 69.13333333333334,
    "lon": -49.5,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Glacier / icefjord",
    "chronology": "Modern glacier with glacial history",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Disko Bay",
    "geology": "Ice stream and fjord",
    "observation": "Active tidewater glacier and ice discharge.",
    "limit": "Property reference, not glacier terminus or paleo-extent.",
    "coordinate_source": "https://whc.unesco.org/en/list/1149/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/1149/",
    "offset": 2.569099938298322,
    "arcmin": 154.14599629789933,
    "meridional_km": 286.5407310097529,
    "band": "Extended",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 4.800000000000011,
        "arcmin": 288.0000000000007,
        "meridional_km": 535.2843675387452,
        "band": "Extended"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 133.8,
        "arcmin": 8028.000000000001,
        "meridional_km": 14846.474192630878,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 2.569099938298322,
        "arcmin": 154.14599629789933,
        "meridional_km": 286.5407310097529,
        "band": "Extended"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 135.69756672836837,
        "arcmin": 8141.854003702102,
        "meridional_km": 15058.056152748635,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "69.13333333333334, -49.5 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC021",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Wrangel Island Reserve",
    "region": "Russian Arctic",
    "layer": "environment",
    "role": "Inventory",
    "lat": 71.1888888888889,
    "lon": -179.71527777777777,
    "scope": "UNESCO public property/component reference; not a feature coordinate",
    "kind": "Quaternary refugium / nature reserve",
    "chronology": "Quaternary to present",
    "confidence": "High designated landscape; dates vary by feature",
    "hydrology": "Chukchi / East Siberian seas",
    "geology": "Unglaciated refugium",
    "observation": "UNESCO documents unusual long-term ecological history.",
    "limit": "Public broad reserve reference; overlaps Western Pacific context.",
    "coordinate_source": "https://whc.unesco.org/en/list/1023/maps/",
    "evidence_source": "https://whc.unesco.org/en/list/1023/",
    "offset": 4.624655493853879,
    "arcmin": 277.47932963123276,
    "meridional_km": 515.8666540414632,
    "band": "Extended",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 6.8555555555555685,
        "arcmin": 411.3333333333341,
        "meridional_km": 764.6102905704573,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 135.85555555555555,
        "arcmin": 8151.333333333333,
        "meridional_km": 15075.800115577922,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 4.624655493853879,
        "arcmin": 277.47932963123276,
        "meridional_km": 515.8666540414632,
        "band": "Extended"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 137.75312228392391,
        "arcmin": 8265.187337035435,
        "meridional_km": 15287.382075701371,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "71.1888888888889, -179.71527777777777 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC022",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "Bering Strait gateway",
    "region": "Alaska–Chukotka",
    "layer": "environment",
    "role": "Inventory",
    "lat": null,
    "lon": null,
    "scope": "Unplotted: no verified public point in this pass",
    "kind": "Regional archaeological / environmental context",
    "chronology": "Last glacial exposure; Holocene flooding ~11 ka",
    "confidence": "Documented context; location unresolved",
    "hydrology": "Pacific–Arctic exchange",
    "geology": "Shallow shelf",
    "observation": "Study estimates modern strait depth ~53 m; exposed during last glacial period and flooded ~11 ka. No verified single point for sill used.",
    "limit": "No precise point; excluded from spatial calculations.",
    "coordinate_source": null,
    "evidence_source": "https://cp.copernicus.org/articles/13/991/2017/",
    "offset": null,
    "arcmin": null,
    "meridional_km": null,
    "band": "No point",
    "nearest_anchor": null,
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": null,
        "arcmin": null,
        "meridional_km": null,
        "band": "No point"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "Not established / withheld"
  },
  {
    "id": "PC023",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "GC12ex Chukchi Shelf core",
    "region": "Chukchi Sea",
    "layer": "environment",
    "role": "Comparison",
    "lat": 72.6,
    "lon": -166,
    "scope": "Published core station, Table 1",
    "kind": "Marine sediment core",
    "chronology": "Late glacial / Holocene",
    "confidence": "High sample location; proxy chronology",
    "hydrology": "Bering Strait throughflow",
    "geology": "Marine shelf sediments",
    "observation": "Sediment proxies record changes in throughflow and productivity after flooding.",
    "limit": "Outside-band control; static modern depth does not reconstruct ice, land or local RSL.",
    "coordinate_source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf",
    "evidence_source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf",
    "elevation_m": -53,
    "vertical_reference": "Published modern water depth, sign reversed; not paleo-depth",
    "offset": 6.0357666049649765,
    "arcmin": 362.1459962978986,
    "meridional_km": 673.3254494790748,
    "band": "Outside",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 8.266666666666666,
        "arcmin": 495.99999999999994,
        "meridional_km": 922.0690860080723,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 137.26666666666665,
        "arcmin": 8236,
        "meridional_km": 15233.258910967477,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 6.0357666049649765,
        "arcmin": 362.1459962978986,
        "meridional_km": 673.3254494790748,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 139.164233395035,
        "arcmin": 8349.854003702101,
        "meridional_km": 15444.840871095614,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "72.6, -166 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC024",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "JPC35 Chukchi Shelf core",
    "region": "Chukchi Sea",
    "layer": "environment",
    "role": "Comparison",
    "lat": 72.37333333333333,
    "lon": -168.07,
    "scope": "Published core station, Table 1",
    "kind": "Marine sediment core",
    "chronology": "Late glacial / Holocene",
    "confidence": "High sample location; proxy chronology",
    "hydrology": "Bering Strait throughflow",
    "geology": "Marine shelf sediments",
    "observation": "Sediment proxies record changes in throughflow and productivity after flooding.",
    "limit": "Outside-band control; static modern depth does not reconstruct ice, land or local RSL.",
    "coordinate_source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf",
    "evidence_source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf",
    "elevation_m": -60,
    "vertical_reference": "Published modern water depth, sign reversed; not paleo-depth",
    "offset": 5.809099938298317,
    "arcmin": 348.545996297899,
    "meridional_km": 648.0313072274483,
    "band": "Outside",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 8.040000000000006,
        "arcmin": 482.4000000000004,
        "meridional_km": 896.7749437564454,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 137.04000000000002,
        "arcmin": 8222.400000000001,
        "meridional_km": 15207.964768722988,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 5.809099938298317,
        "arcmin": 348.545996297899,
        "meridional_km": 648.0313072274483,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 138.93756672836835,
        "arcmin": 8336.2540037021,
        "meridional_km": 15419.546728850322,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "72.37333333333333, -168.07 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC025",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "north",
    "name": "JPC30 Chukchi Shelf core",
    "region": "Chukchi Sea",
    "layer": "environment",
    "role": "Comparison",
    "lat": 73.09833333333333,
    "lon": -168.42166666666665,
    "scope": "Published core station, Table 1",
    "kind": "Marine sediment core",
    "chronology": "Late glacial / Holocene",
    "confidence": "High sample location; proxy chronology",
    "hydrology": "Bering Strait throughflow",
    "geology": "Marine shelf sediments",
    "observation": "Sediment proxies record changes in throughflow and productivity after flooding.",
    "limit": "Outside-band control; static modern depth does not reconstruct ice, land or local RSL.",
    "coordinate_source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf",
    "evidence_source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf",
    "elevation_m": -75,
    "vertical_reference": "Published modern water depth, sign reversed; not paleo-depth",
    "offset": 6.534099938298311,
    "arcmin": 392.0459962978987,
    "meridional_km": 728.9373846297892,
    "band": "Outside",
    "nearest_anchor": "X",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": 8.765,
        "arcmin": 525.9000000000001,
        "meridional_km": 977.6810211587888,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": 137.765,
        "arcmin": 8265.9,
        "meridional_km": 15288.870846103311,
        "band": "Outside"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": 6.534099938298311,
        "arcmin": 392.0459962978987,
        "meridional_km": 728.9373846297892,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 139.66256672836835,
        "arcmin": 8379.7540037021,
        "meridional_km": 15500.452806233263,
        "band": "Outside"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "73.09833333333333, -168.42166666666665 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC026",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "Palmer Station",
    "region": "Antarctic Peninsula",
    "layer": "environment",
    "role": "Comparison",
    "lat": -64.77416666666667,
    "lon": -64.05333333333333,
    "scope": "Official public station reference",
    "kind": "Modern polar science / historic station",
    "chronology": "20th century–present",
    "confidence": "High modern location",
    "hydrology": "Coastal ice and ocean",
    "geology": "Anvers Island",
    "observation": "US Antarctic Program research station.",
    "limit": "Modern observation control only; not evidence of ancient habitation.",
    "coordinate_source": "https://www.usap.gov/usapgov/travelanddeployment/documents/usap-participant-guide-2024.pdf",
    "evidence_source": "https://www.usap.gov/usapgov/travelanddeployment/documents/usap-participant-guide-2024.pdf",
    "offset": -0.1075000000000017,
    "arcmin": -6.450000000000102,
    "meridional_km": 11.985001444128663,
    "band": "Core",
    "nearest_anchor": "W",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -129.10750000000002,
        "arcmin": -7746.450000000001,
        "meridional_km": 14323.174826785473,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -0.1075000000000017,
        "arcmin": -6.450000000000102,
        "meridional_km": 11.985001444128663,
        "band": "Core"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -131.3384000617017,
        "arcmin": -7880.304003702102,
        "meridional_km": 14571.918463186676,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 1.7900667283683447,
        "arcmin": 107.40400370210068,
        "meridional_km": 199.59695877352547,
        "band": "Regional"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-64.77416666666667, -64.05333333333333 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC027",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "Port Lockroy",
    "region": "Antarctic Peninsula",
    "layer": "environment",
    "role": "Comparison",
    "lat": -64.81666666666666,
    "lon": -63.5,
    "scope": "Official public station reference",
    "kind": "Modern polar science / historic station",
    "chronology": "1944 onward",
    "confidence": "High modern location",
    "hydrology": "Coastal ice and ocean",
    "geology": "Goudier Island",
    "observation": "British historic research station and Treaty heritage site.",
    "limit": "Modern observation control only; not evidence of ancient habitation.",
    "coordinate_source": "https://www.bas.ac.uk/about/history/british-research-stations-and-refuges/",
    "evidence_source": "https://www.bas.ac.uk/about/history/british-research-stations-and-refuges/",
    "offset": -0.14999999999999147,
    "arcmin": -8.999999999999488,
    "meridional_km": 16.723306148266357,
    "band": "Core",
    "nearest_anchor": "W",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -129.14999999999998,
        "arcmin": -7748.999999999998,
        "meridional_km": 14327.91313148708,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -0.14999999999999147,
        "arcmin": -8.999999999999488,
        "meridional_km": 16.723306148266357,
        "band": "Core"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -131.38090006170168,
        "arcmin": -7882.854003702101,
        "meridional_km": 14576.656767888348,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 1.747566728368355,
        "arcmin": 104.8540037021013,
        "meridional_km": 194.85865406938782,
        "band": "Regional"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-64.81666666666666, -63.5 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC028",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "Detaille Island",
    "region": "Antarctic Peninsula",
    "layer": "environment",
    "role": "Comparison",
    "lat": -66.86666666666666,
    "lon": -66.8,
    "scope": "Official public station reference",
    "kind": "Modern polar science / historic station",
    "chronology": "1956–1959",
    "confidence": "High modern location",
    "hydrology": "Coastal ice and ocean",
    "geology": "Lallemand Fjord",
    "observation": "British survey, geology and meteorology station; historic site.",
    "limit": "Modern observation control only; not evidence of ancient habitation.",
    "coordinate_source": "https://www.bas.ac.uk/about/history/british-research-stations-and-refuges/",
    "evidence_source": "https://www.bas.ac.uk/about/history/british-research-stations-and-refuges/",
    "offset": -0.30243327163164224,
    "arcmin": -18.145996297898535,
    "meridional_km": 33.72668391545487,
    "band": "Core",
    "nearest_anchor": "Y",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -131.2,
        "arcmin": -7871.999999999999,
        "meridional_km": 14556.498469356311,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -2.1999999999999886,
        "arcmin": -131.99999999999932,
        "meridional_km": 245.30864413310906,
        "band": "Regional"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -133.43090006170166,
        "arcmin": -8005.854003702099,
        "meridional_km": 14805.24210576105,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": -0.30243327163164224,
        "arcmin": -18.145996297898535,
        "meridional_km": 33.72668391545487,
        "band": "Core"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-66.86666666666666, -66.8 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC029",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "Rothera",
    "region": "Antarctic Peninsula",
    "layer": "environment",
    "role": "Comparison",
    "lat": -67.568889,
    "lon": -68.1248,
    "scope": "Official public station reference",
    "kind": "Modern polar science / historic station",
    "chronology": "1975–present",
    "confidence": "High modern location",
    "hydrology": "Coastal ice and ocean",
    "geology": "Adelaide Island",
    "observation": "British long-term glaciology and climate research station.",
    "limit": "Modern observation control only; not evidence of ancient habitation.",
    "coordinate_source": "https://www.bas.ac.uk/polar-operations/sites-and-facilities/facility/rothera/",
    "evidence_source": "https://www.bas.ac.uk/polar-operations/sites-and-facilities/facility/rothera/",
    "offset": -1.0046556049649809,
    "arcmin": -60.27933629789885,
    "meridional_km": 112.04193994731514,
    "band": "Regional",
    "nearest_anchor": "Y",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -131.90222233333333,
        "arcmin": -7914.133339999999,
        "meridional_km": 14634.813725351542,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -2.9022223333333272,
        "arcmin": -174.13333999999963,
        "meridional_km": 323.62390016496937,
        "band": "Extended"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -134.133122395035,
        "arcmin": -8047.9873437021,
        "meridional_km": 14883.557361757801,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": -1.0046556049649809,
        "arcmin": -60.27933629789885,
        "meridional_km": 112.04193994731514,
        "band": "Regional"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-67.568889, -68.1248 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC030",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "Casey",
    "region": "East Antarctica",
    "layer": "environment",
    "role": "Comparison",
    "lat": -66.2822,
    "lon": 110.5266,
    "scope": "Official public station reference",
    "kind": "Modern polar science / historic station",
    "chronology": "Modern station",
    "confidence": "High modern location",
    "hydrology": "Coastal ice and ocean",
    "geology": "Windmill Islands",
    "observation": "Australian coastal research station near the ice cap.",
    "limit": "Modern observation control only; not evidence of ancient habitation.",
    "coordinate_source": "https://www.antarctica.gov.au/antarctic-operations/stations-and-field-locations/casey/",
    "evidence_source": "https://www.antarctica.gov.au/antarctic-operations/stations-and-field-locations/casey/",
    "offset": 0.2820333950350147,
    "arcmin": 16.92200370210088,
    "meridional_km": 31.450553178199446,
    "band": "Core",
    "nearest_anchor": "Y",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -130.61553333333333,
        "arcmin": -7836.932,
        "meridional_km": 14491.321232294335,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -1.6155333333333317,
        "arcmin": -96.9319999999999,
        "meridional_km": 180.13140703945479,
        "band": "Regional"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -132.84643339503504,
        "arcmin": -7970.786003702102,
        "meridional_km": 14740.064868697958,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 0.2820333950350147,
        "arcmin": 16.92200370210088,
        "meridional_km": 31.450553178199446,
        "band": "Core"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-66.2822, 110.5266 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC031",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "Mawson",
    "region": "East Antarctica",
    "layer": "environment",
    "role": "Comparison",
    "lat": -67.6027,
    "lon": 62.873,
    "scope": "Official public station reference",
    "kind": "Modern polar science / historic station",
    "chronology": "1954–present",
    "confidence": "High modern location",
    "hydrology": "Coastal ice and ocean",
    "geology": "Coastal rock",
    "observation": "Australian research station south of the circle.",
    "limit": "Modern observation control only; not evidence of ancient habitation.",
    "coordinate_source": "https://www.antarctica.gov.au/antarctic-operations/stations-and-field-locations/mawson/",
    "evidence_source": "https://www.antarctica.gov.au/antarctic-operations/stations-and-field-locations/mawson/",
    "offset": -1.0384666049649809,
    "arcmin": -62.30799629789885,
    "meridional_km": 115.81288128964496,
    "band": "Regional",
    "nearest_anchor": "Y",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -131.93603333333334,
        "arcmin": -7916.162,
        "meridional_km": 14638.584666692155,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -2.9360333333333273,
        "arcmin": -176.16199999999964,
        "meridional_km": 327.3948415072992,
        "band": "Extended"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -134.16693339503502,
        "arcmin": -8050.016003702101,
        "meridional_km": 14887.328303098477,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": -1.0384666049649809,
        "arcmin": -62.30799629789885,
        "meridional_km": 115.81288128964496,
        "band": "Regional"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-67.6027, 62.873 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC032",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "Davis",
    "region": "East Antarctica",
    "layer": "environment",
    "role": "Comparison",
    "lat": -68.5763,
    "lon": 77.9688,
    "scope": "Official public station reference",
    "kind": "Modern polar science / historic station",
    "chronology": "Modern station",
    "confidence": "High modern location",
    "hydrology": "Coastal ice and ocean",
    "geology": "Vestfold Hills",
    "observation": "Australian research station in a coastal ice-free landscape.",
    "limit": "Modern observation control only; not evidence of ancient habitation.",
    "coordinate_source": "https://www.antarctica.gov.au/antarctic-operations/stations-and-field-locations/davis/",
    "evidence_source": "https://www.antarctica.gov.au/antarctic-operations/stations-and-field-locations/davis/",
    "offset": -2.0120666049649856,
    "arcmin": -120.72399629789913,
    "meridional_km": 224.40522175286307,
    "band": "Regional",
    "nearest_anchor": "Y",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -132.90963333333332,
        "arcmin": -7974.5779999999995,
        "meridional_km": 14747.177007107428,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -3.909633333333332,
        "arcmin": -234.57799999999992,
        "meridional_km": 435.9871819705174,
        "band": "Extended"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -135.14053339503502,
        "arcmin": -8108.432003702102,
        "meridional_km": 14995.92064351615,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": -2.0120666049649856,
        "arcmin": -120.72399629789913,
        "meridional_km": 224.40522175286307,
        "band": "Regional"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-68.5763, 77.9688 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC033",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "Dumont d’Urville tide gauge",
    "region": "Adélie Land, Antarctica",
    "layer": "environment",
    "role": "Comparison",
    "lat": -66.651944,
    "lon": 140.001667,
    "scope": "Official public station reference",
    "kind": "Modern polar science / historic station",
    "chronology": "Modern monitoring",
    "confidence": "High modern location",
    "hydrology": "Coastal ice and ocean",
    "geology": "Coastal archipelago",
    "observation": "IOC operational sea-level monitoring location; coordinates refer to catalog sensor.",
    "limit": "Modern observation control only; not evidence of ancient habitation.",
    "coordinate_source": "https://www.ioc-sealevelmonitoring.org/ssc/stationdetails.php?id=SSC-dumo",
    "evidence_source": "https://www.ioc-sealevelmonitoring.org/ssc/stationdetails.php?id=SSC-dumo",
    "offset": -0.08771060496498251,
    "arcmin": -5.2626362978989505,
    "meridional_km": 9.781156532761177,
    "band": "Core",
    "nearest_anchor": "Y",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -130.98527733333333,
        "arcmin": -7859.11664,
        "meridional_km": 14532.55294198513,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -1.985277333333329,
        "arcmin": -119.11663999999973,
        "meridional_km": 221.36311675041532,
        "band": "Regional"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -133.216177395035,
        "arcmin": -7992.9706437021005,
        "meridional_km": 14781.296578389452,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": -0.08771060496498251,
        "arcmin": -5.2626362978989505,
        "meridional_km": 9.781156532761177,
        "band": "Core"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-66.651944, 140.001667 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC034",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "ODP 1098 Palmer Deep",
    "region": "Antarctic Peninsula",
    "layer": "environment",
    "role": "Inventory",
    "lat": -64.862,
    "lon": -64.20783333333334,
    "scope": "Leg 178 published station table",
    "kind": "Marine sediment core",
    "chronology": "Late Quaternary / Holocene sediment archive",
    "confidence": "High location and sampled modern depth",
    "hydrology": "Palmer Deep",
    "geology": "Glacially overdeepened marine basin",
    "observation": "Sediment archives used for Antarctic Peninsula paleoenvironment reconstruction.",
    "limit": "Core penetration is not water depth; two stations in same basin, not independent regional evidence.",
    "coordinate_source": "https://mzs.rm.ingv.it/rapporti_campagna/CA_1997-1998.pdf",
    "evidence_source": "https://www-odp.tamu.edu/publications/178_SR/VOLUME/CHAPTERS/SR178_05.PDF",
    "elevation_m": -1010.4,
    "vertical_reference": "Published modern water depth, sign reversed; not paleo-depth",
    "offset": -0.19533333333332337,
    "arcmin": -11.719999999999402,
    "meridional_km": 21.77752795635213,
    "band": "Core",
    "nearest_anchor": "W",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -129.19533333333334,
        "arcmin": -7751.72,
        "meridional_km": 14332.967353292479,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -0.19533333333332337,
        "arcmin": -11.719999999999402,
        "meridional_km": 21.77752795635213,
        "band": "Core"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -131.426233395035,
        "arcmin": -7885.5740037021005,
        "meridional_km": 14581.710989693807,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 1.702233395035023,
        "arcmin": 102.13400370210138,
        "meridional_km": 189.80443226130205,
        "band": "Regional"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-64.862, -64.20783333333334 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC035",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "ODP 1099 Palmer Deep",
    "region": "Antarctic Peninsula",
    "layer": "environment",
    "role": "Inventory",
    "lat": -64.94516666666667,
    "lon": -64.31533333333333,
    "scope": "Leg 178 published station table",
    "kind": "Marine sediment core",
    "chronology": "Late Quaternary / Holocene sediment archive",
    "confidence": "High location and sampled modern depth",
    "hydrology": "Palmer Deep",
    "geology": "Glacially overdeepened marine basin",
    "observation": "Sediment archives used for Antarctic Peninsula paleoenvironment reconstruction.",
    "limit": "Core penetration is not water depth; two stations in same basin, not independent regional evidence.",
    "coordinate_source": "https://mzs.rm.ingv.it/rapporti_campagna/CA_1997-1998.pdf",
    "evidence_source": "https://www-odp.tamu.edu/publications/178_SR/VOLUME/CHAPTERS/SR178_05.PDF",
    "elevation_m": -1399.8,
    "vertical_reference": "Published modern water depth, sign reversed; not paleo-depth",
    "offset": -0.278499999999994,
    "arcmin": -16.70999999999964,
    "meridional_km": 31.04987588867532,
    "band": "Core",
    "nearest_anchor": "W",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -129.2785,
        "arcmin": -7756.710000000001,
        "meridional_km": 14342.239701219878,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -0.278499999999994,
        "arcmin": -16.70999999999964,
        "meridional_km": 31.04987588867532,
        "band": "Core"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -131.50940006170168,
        "arcmin": -7890.564003702101,
        "meridional_km": 14590.983337621325,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": 1.6190667283683524,
        "arcmin": 97.14400370210114,
        "meridional_km": 180.53208432897887,
        "band": "Regional"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-64.94516666666667, -64.31533333333333 (decimal conversion; see source; precision does not imply accuracy)"
  },
  {
    "id": "PC036",
    "atlas": "PC9",
    "axis": "latitude",
    "hemisphere": "south",
    "name": "JPC-43B",
    "region": "East Antarctic margin",
    "layer": "environment",
    "role": "Inventory",
    "lat": -66.93166666666667,
    "lon": 63.12166666666667,
    "scope": "Published core locality, Table I",
    "kind": "Marine deglaciation sediment core",
    "chronology": "~11.45 ±0.30 cal ka BP onset estimate",
    "confidence": "Published radiocarbon estimate, reservoir and age model uncertainty",
    "hydrology": "Continental shelf",
    "geology": "Glacial marine sediments",
    "observation": "Published review compiles deglacial retreat timing and water depth.",
    "limit": "Ice retreat age is not ground elevation or human occupation.",
    "coordinate_source": "https://www.pure.ed.ac.uk/ws/portalfiles/portal/8554692/download.pdf",
    "evidence_source": "https://www.pure.ed.ac.uk/ws/portalfiles/portal/8554692/download.pdf",
    "elevation_m": -465,
    "vertical_reference": "Published modern water depth, sign reversed; not paleo-depth",
    "offset": -0.3674332716316542,
    "arcmin": -22.04599629789925,
    "meridional_km": 40.97550898966658,
    "band": "Core",
    "nearest_anchor": "Y",
    "band_reference": "Nearest of V/W/X/Y; north positive; astronomical epoch 2027-01-01 12:00 TT",
    "anchors": [
      {
        "id": "V",
        "label": "64°20′N · candidate",
        "axis": "latitude",
        "offset": -131.265,
        "arcmin": -7875.9,
        "meridional_km": 14563.74729442706,
        "band": "Outside"
      },
      {
        "id": "W",
        "label": "64°40′S · candidate",
        "axis": "latitude",
        "offset": -2.2650000000000006,
        "arcmin": -135.90000000000003,
        "meridional_km": 252.55746920732074,
        "band": "Regional"
      },
      {
        "id": "X",
        "label": "2027 mean Arctic Circle",
        "axis": "latitude",
        "offset": -133.4959000617017,
        "arcmin": -8009.754003702102,
        "meridional_km": 14812.490930831944,
        "band": "Outside"
      },
      {
        "id": "Y",
        "label": "2027 mean Antarctic Circle",
        "axis": "latitude",
        "offset": -0.3674332716316542,
        "arcmin": -22.04599629789925,
        "meridional_km": 40.97550898966658,
        "band": "Core"
      }
    ],
    "provenance": "Source-linked reconnaissance; overlapping atlas records are not independent evidence",
    "original_coordinate": "-66.93166666666667, 63.12166666666667 (decimal conversion; see source; precision does not imply accuracy)"
  }
]);
D.paleo_scenarios.depths_m.push(...[
  {
    "name": "GC12ex Chukchi Shelf core",
    "elevation": -53,
    "source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf"
  },
  {
    "name": "JPC35 Chukchi Shelf core",
    "elevation": -60,
    "source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf"
  },
  {
    "name": "JPC30 Chukchi Shelf core",
    "elevation": -75,
    "source": "https://repository.kopri.re.kr/bitstream/201206/13021/1/2017-0325.pdf"
  },
  {
    "name": "ODP 1098 Palmer Deep",
    "elevation": -1010.4,
    "source": "https://mzs.rm.ingv.it/rapporti_campagna/CA_1997-1998.pdf"
  },
  {
    "name": "ODP 1099 Palmer Deep",
    "elevation": -1399.8,
    "source": "https://mzs.rm.ingv.it/rapporti_campagna/CA_1997-1998.pdf"
  },
  {
    "name": "JPC-43B",
    "elevation": -465,
    "source": "https://www.pure.ed.ac.uk/ws/portalfiles/portal/8554692/download.pdf"
  }
]);
})(window.STUDIO_DATA);
