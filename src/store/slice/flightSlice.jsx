// features/flights/flightSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

// Async thunk

const data = {
  status: true,
  timestamp: 1754460427018,
  data: {
    context: {
      status: "incomplete",
      sessionId:
        "KLUv_WAwACUHAPZQNCPApwNw_P9_uXWlXJVSJmnbP5u6ZZIpJcmptZ0a3dZKD1EiAikAKwAqAC7Gze7E0hfD1wwdgsJwx7eYg72-Jftz2bY3m3UTfmz3LDkogRQNYFmgj4Lu6Xpv7le19mybc-o9r7_OCshB2SiLQoCBPiISyIRxbnbWl5iL6a-5DK1eRl74T5VqBAsDmNWPNap75pr86clPafOj8oSp36NpHXRA2gSWRgrDAQmEYoAR6nNtZ_25WnvSN22qt5Vx33LSyGg0HIfGd_u9Yoo5mNzWpTMPBQDnUDAAiWvQ8IYNFzhTUg==",
      totalResults: 10,
    },
    itineraries: [
      {
        id: "13542-2508071305--30598-0-12712-2508071555",
        price: {
          raw: 793.98,
          formatted: "$794",
          pricingOptionId: "m0_O8uD8YYxU",
        },
        legs: [
          {
            id: "13542-2508071305--30598-0-12712-2508071555",
            origin: {
              id: "LGW",
              entityId: "95565051",
              name: "London Gatwick",
              displayCode: "LGW",
              city: "London",
              country: "United Kingdom",
              isHighlighted: false,
            },
            destination: {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
              displayCode: "JFK",
              city: "New York",
              country: "United States",
              isHighlighted: false,
            },
            durationInMinutes: 470,
            stopCount: 0,
            isSmallestStops: false,
            departure: "2025-08-07T13:05:00",
            arrival: "2025-08-07T15:55:00",
            timeDeltaInDays: 0,
            carriers: {
              marketing: [
                {
                  id: -30598,
                  alternateId: "I)",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/I%29.png",
                  name: "Norse Atlantic Airways (UK)",
                },
              ],
              operationType: "fully_operated",
            },
            segments: [
              {
                id: "13542-12712-2508071305-2508071555--30598",
                origin: {
                  flightPlaceId: "LGW",
                  displayCode: "LGW",
                  parent: {
                    flightPlaceId: "LOND",
                    displayCode: "LON",
                    name: "London",
                    type: "City",
                  },
                  name: "London Gatwick",
                  type: "Airport",
                  country: "United Kingdom",
                },
                destination: {
                  flightPlaceId: "JFK",
                  displayCode: "JFK",
                  parent: {
                    flightPlaceId: "NYCA",
                    displayCode: "NYC",
                    name: "New York",
                    type: "City",
                  },
                  name: "New York John F. Kennedy",
                  type: "Airport",
                  country: "United States",
                },
                departure: "2025-08-07T13:05:00",
                arrival: "2025-08-07T15:55:00",
                durationInMinutes: 470,
                flightNumber: "701",
                marketingCarrier: {
                  id: -30598,
                  name: "Norse Atlantic Airways (UK)",
                  alternateId: "I)",
                  allianceId: 0,
                  displayCode: "Z0",
                },
                operatingCarrier: {
                  id: -30598,
                  name: "Norse Atlantic Airways (UK)",
                  alternateId: "I)",
                  allianceId: 0,
                  displayCode: "Z0",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
            ],
          },
        ],
        isSelfTransfer: false,
        isProtectedSelfTransfer: false,
        farePolicy: {
          isChangeAllowed: false,
          isPartiallyChangeable: false,
          isCancellationAllowed: false,
          isPartiallyRefundable: false,
        },
        fareAttributes: {},
        tags: ["second_cheapest", "second_shortest"],
        isMashUp: false,
        hasFlexibleOptions: false,
        score: 0.999,
      },
      {
        id: "13554-2508070815--32171-0-12712-2508071119",
        price: {
          raw: 1144.8,
          formatted: "$1,145",
          pricingOptionId: "9icT60tyj6CK",
        },
        legs: [
          {
            id: "13554-2508070815--32171-0-12712-2508071119",
            origin: {
              id: "LHR",
              entityId: "95565050",
              name: "London Heathrow",
              displayCode: "LHR",
              city: "London",
              country: "United Kingdom",
              isHighlighted: false,
            },
            destination: {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
              displayCode: "JFK",
              city: "New York",
              country: "United States",
              isHighlighted: false,
            },
            durationInMinutes: 484,
            stopCount: 0,
            isSmallestStops: false,
            departure: "2025-08-07T08:15:00",
            arrival: "2025-08-07T11:19:00",
            timeDeltaInDays: 0,
            carriers: {
              marketing: [
                {
                  id: -32171,
                  alternateId: "B6",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/B6.png",
                  name: "jetBlue",
                },
              ],
              operationType: "fully_operated",
            },
            segments: [
              {
                id: "13554-12712-2508070815-2508071119--32171",
                origin: {
                  flightPlaceId: "LHR",
                  displayCode: "LHR",
                  parent: {
                    flightPlaceId: "LOND",
                    displayCode: "LON",
                    name: "London",
                    type: "City",
                  },
                  name: "London Heathrow",
                  type: "Airport",
                  country: "United Kingdom",
                },
                destination: {
                  flightPlaceId: "JFK",
                  displayCode: "JFK",
                  parent: {
                    flightPlaceId: "NYCA",
                    displayCode: "NYC",
                    name: "New York",
                    type: "City",
                  },
                  name: "New York John F. Kennedy",
                  type: "Airport",
                  country: "United States",
                },
                departure: "2025-08-07T08:15:00",
                arrival: "2025-08-07T11:19:00",
                durationInMinutes: 484,
                flightNumber: "2220",
                marketingCarrier: {
                  id: -32171,
                  name: "jetBlue",
                  alternateId: "B6",
                  allianceId: 0,
                  displayCode: "B6",
                },
                operatingCarrier: {
                  id: -32171,
                  name: "jetBlue",
                  alternateId: "B6",
                  allianceId: 0,
                  displayCode: "B6",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
            ],
          },
        ],
        isSelfTransfer: false,
        isProtectedSelfTransfer: false,
        farePolicy: {
          isChangeAllowed: false,
          isPartiallyChangeable: false,
          isCancellationAllowed: false,
          isPartiallyRefundable: false,
        },
        fareAttributes: {},
        isMashUp: false,
        hasFlexibleOptions: false,
        score: 0.576258,
      },
      {
        id: "13542-2508071305--30842-0-12712-2508071555",
        price: {
          raw: 829.42,
          formatted: "$830",
          pricingOptionId: "3o4RT6Smc9oI",
        },
        legs: [
          {
            id: "13542-2508071305--30842-0-12712-2508071555",
            origin: {
              id: "LGW",
              entityId: "95565051",
              name: "London Gatwick",
              displayCode: "LGW",
              city: "London",
              country: "United Kingdom",
              isHighlighted: false,
            },
            destination: {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
              displayCode: "JFK",
              city: "New York",
              country: "United States",
              isHighlighted: false,
            },
            durationInMinutes: 470,
            stopCount: 0,
            isSmallestStops: false,
            departure: "2025-08-07T13:05:00",
            arrival: "2025-08-07T15:55:00",
            timeDeltaInDays: 0,
            carriers: {
              marketing: [
                {
                  id: -30842,
                  alternateId: "~D",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/%7ED.png",
                  name: "Hahn Air Technologies",
                },
              ],
              operating: [
                {
                  id: -30598,
                  alternateId: "I)",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/I%29.png",
                  name: "Norse Atlantic Airways (UK)",
                },
              ],
              operationType: "not_operated",
            },
            segments: [
              {
                id: "13542-12712-2508071305-2508071555--30842",
                origin: {
                  flightPlaceId: "LGW",
                  displayCode: "LGW",
                  parent: {
                    flightPlaceId: "LOND",
                    displayCode: "LON",
                    name: "London",
                    type: "City",
                  },
                  name: "London Gatwick",
                  type: "Airport",
                  country: "United Kingdom",
                },
                destination: {
                  flightPlaceId: "JFK",
                  displayCode: "JFK",
                  parent: {
                    flightPlaceId: "NYCA",
                    displayCode: "NYC",
                    name: "New York",
                    type: "City",
                  },
                  name: "New York John F. Kennedy",
                  type: "Airport",
                  country: "United States",
                },
                departure: "2025-08-07T13:05:00",
                arrival: "2025-08-07T15:55:00",
                durationInMinutes: 470,
                flightNumber: "1160",
                marketingCarrier: {
                  id: -30842,
                  name: "Hahn Air Technologies",
                  alternateId: "~D",
                  allianceId: 0,
                  displayCode: "X1",
                },
                operatingCarrier: {
                  id: -30598,
                  name: "Norse Atlantic Airways (UK)",
                  alternateId: "I)",
                  allianceId: 0,
                  displayCode: "Z0",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
            ],
          },
        ],
        isSelfTransfer: false,
        isProtectedSelfTransfer: false,
        farePolicy: {
          isChangeAllowed: false,
          isPartiallyChangeable: false,
          isCancellationAllowed: false,
          isPartiallyRefundable: false,
        },
        fareAttributes: {},
        tags: ["third_shortest"],
        isMashUp: false,
        hasFlexibleOptions: false,
        score: 0.514843,
      },
      {
        id: "13554-2508071155--32171-0-12712-2508071513",
        price: {
          raw: 1144.8,
          formatted: "$1,145",
          pricingOptionId: "5QO134CmW2jW",
        },
        legs: [
          {
            id: "13554-2508071155--32171-0-12712-2508071513",
            origin: {
              id: "LHR",
              entityId: "95565050",
              name: "London Heathrow",
              displayCode: "LHR",
              city: "London",
              country: "United Kingdom",
              isHighlighted: false,
            },
            destination: {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
              displayCode: "JFK",
              city: "New York",
              country: "United States",
              isHighlighted: false,
            },
            durationInMinutes: 498,
            stopCount: 0,
            isSmallestStops: false,
            departure: "2025-08-07T11:55:00",
            arrival: "2025-08-07T15:13:00",
            timeDeltaInDays: 0,
            carriers: {
              marketing: [
                {
                  id: -32171,
                  alternateId: "B6",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/B6.png",
                  name: "jetBlue",
                },
              ],
              operationType: "fully_operated",
            },
            segments: [
              {
                id: "13554-12712-2508071155-2508071513--32171",
                origin: {
                  flightPlaceId: "LHR",
                  displayCode: "LHR",
                  parent: {
                    flightPlaceId: "LOND",
                    displayCode: "LON",
                    name: "London",
                    type: "City",
                  },
                  name: "London Heathrow",
                  type: "Airport",
                  country: "United Kingdom",
                },
                destination: {
                  flightPlaceId: "JFK",
                  displayCode: "JFK",
                  parent: {
                    flightPlaceId: "NYCA",
                    displayCode: "NYC",
                    name: "New York",
                    type: "City",
                  },
                  name: "New York John F. Kennedy",
                  type: "Airport",
                  country: "United States",
                },
                departure: "2025-08-07T11:55:00",
                arrival: "2025-08-07T15:13:00",
                durationInMinutes: 498,
                flightNumber: "20",
                marketingCarrier: {
                  id: -32171,
                  name: "jetBlue",
                  alternateId: "B6",
                  allianceId: 0,
                  displayCode: "B6",
                },
                operatingCarrier: {
                  id: -32171,
                  name: "jetBlue",
                  alternateId: "B6",
                  allianceId: 0,
                  displayCode: "B6",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
            ],
          },
        ],
        isSelfTransfer: false,
        isProtectedSelfTransfer: false,
        farePolicy: {
          isChangeAllowed: false,
          isPartiallyChangeable: false,
          isCancellationAllowed: false,
          isPartiallyRefundable: false,
        },
        fareAttributes: {},
        isMashUp: false,
        hasFlexibleOptions: false,
        score: 0.499328,
      },
      {
        id: "13542-2508070725--31685,-31899-2-12712-2508071935",
        price: {
          raw: 572.95,
          formatted: "$573",
          pricingOptionId: "NelcaK8hgexG",
        },
        legs: [
          {
            id: "13542-2508070725--31685,-31899-2-12712-2508071935",
            origin: {
              id: "LGW",
              entityId: "95565051",
              name: "London Gatwick",
              displayCode: "LGW",
              city: "London",
              country: "United Kingdom",
              isHighlighted: false,
            },
            destination: {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
              displayCode: "JFK",
              city: "New York",
              country: "United States",
              isHighlighted: false,
            },
            durationInMinutes: 1030,
            stopCount: 2,
            isSmallestStops: false,
            departure: "2025-08-07T07:25:00",
            arrival: "2025-08-07T19:35:00",
            timeDeltaInDays: 0,
            carriers: {
              marketing: [
                {
                  id: -31685,
                  alternateId: "07",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/07.png",
                  name: "Vueling Airlines",
                },
                {
                  id: -31899,
                  alternateId: "S4",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/S4.png",
                  name: "Azores Airlines",
                },
              ],
              operationType: "fully_operated",
            },
            segments: [
              {
                id: "13542-9925-2508070725-2508071025--31685",
                origin: {
                  flightPlaceId: "LGW",
                  displayCode: "LGW",
                  parent: {
                    flightPlaceId: "LOND",
                    displayCode: "LON",
                    name: "London",
                    type: "City",
                  },
                  name: "London Gatwick",
                  type: "Airport",
                  country: "United Kingdom",
                },
                destination: {
                  flightPlaceId: "BIO",
                  displayCode: "BIO",
                  parent: {
                    flightPlaceId: "BILB",
                    displayCode: "BIO",
                    name: "Bilbao",
                    type: "City",
                  },
                  name: "Bilbao",
                  type: "Airport",
                  country: "Spain",
                },
                departure: "2025-08-07T07:25:00",
                arrival: "2025-08-07T10:25:00",
                durationInMinutes: 120,
                flightNumber: "6632",
                marketingCarrier: {
                  id: -31685,
                  name: "Vueling Airlines",
                  alternateId: "07",
                  allianceId: 0,
                  displayCode: "VY",
                },
                operatingCarrier: {
                  id: -31685,
                  name: "Vueling Airlines",
                  alternateId: "07",
                  allianceId: 0,
                  displayCode: "VY",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
              {
                id: "9925-15256-2508071355-2508071505--31899",
                origin: {
                  flightPlaceId: "BIO",
                  displayCode: "BIO",
                  parent: {
                    flightPlaceId: "BILB",
                    displayCode: "BIO",
                    name: "Bilbao",
                    type: "City",
                  },
                  name: "Bilbao",
                  type: "Airport",
                  country: "Spain",
                },
                destination: {
                  flightPlaceId: "PDL",
                  displayCode: "PDL",
                  parent: {
                    flightPlaceId: "PONT",
                    displayCode: "PDL",
                    name: "Ponta Delgada",
                    type: "City",
                  },
                  name: "Ponta Delgada",
                  type: "Airport",
                  country: "Portugal",
                },
                departure: "2025-08-07T13:55:00",
                arrival: "2025-08-07T15:05:00",
                durationInMinutes: 190,
                flightNumber: "505",
                marketingCarrier: {
                  id: -31899,
                  name: "Azores Airlines",
                  alternateId: "S4",
                  allianceId: 0,
                  displayCode: "S4",
                },
                operatingCarrier: {
                  id: -31899,
                  name: "Azores Airlines",
                  alternateId: "S4",
                  allianceId: 0,
                  displayCode: "S4",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
              {
                id: "15256-12712-2508071730-2508071935--31899",
                origin: {
                  flightPlaceId: "PDL",
                  displayCode: "PDL",
                  parent: {
                    flightPlaceId: "PONT",
                    displayCode: "PDL",
                    name: "Ponta Delgada",
                    type: "City",
                  },
                  name: "Ponta Delgada",
                  type: "Airport",
                  country: "Portugal",
                },
                destination: {
                  flightPlaceId: "JFK",
                  displayCode: "JFK",
                  parent: {
                    flightPlaceId: "NYCA",
                    displayCode: "NYC",
                    name: "New York",
                    type: "City",
                  },
                  name: "New York John F. Kennedy",
                  type: "Airport",
                  country: "United States",
                },
                departure: "2025-08-07T17:30:00",
                arrival: "2025-08-07T19:35:00",
                durationInMinutes: 365,
                flightNumber: "247",
                marketingCarrier: {
                  id: -31899,
                  name: "Azores Airlines",
                  alternateId: "S4",
                  allianceId: 0,
                  displayCode: "S4",
                },
                operatingCarrier: {
                  id: -31899,
                  name: "Azores Airlines",
                  alternateId: "S4",
                  allianceId: 0,
                  displayCode: "S4",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
            ],
          },
        ],
        isSelfTransfer: false,
        isProtectedSelfTransfer: true,
        farePolicy: {
          isChangeAllowed: false,
          isPartiallyChangeable: false,
          isCancellationAllowed: false,
          isPartiallyRefundable: false,
        },
        fareAttributes: {},
        tags: ["cheapest"],
        isMashUp: false,
        hasFlexibleOptions: false,
        score: 0.481987,
      },
      {
        id: "13554-2508071155--31781-0-12712-2508071513",
        price: {
          raw: 1315,
          formatted: "$1,315",
          pricingOptionId: "i0aoajFk8UHp",
        },
        legs: [
          {
            id: "13554-2508071155--31781-0-12712-2508071513",
            origin: {
              id: "LHR",
              entityId: "95565050",
              name: "London Heathrow",
              displayCode: "LHR",
              city: "London",
              country: "United Kingdom",
              isHighlighted: false,
            },
            destination: {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
              displayCode: "JFK",
              city: "New York",
              country: "United States",
              isHighlighted: false,
            },
            durationInMinutes: 498,
            stopCount: 0,
            isSmallestStops: false,
            departure: "2025-08-07T11:55:00",
            arrival: "2025-08-07T15:13:00",
            timeDeltaInDays: 0,
            carriers: {
              marketing: [
                {
                  id: -31781,
                  alternateId: "TP",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/TP.png",
                  name: "TAP Air Portugal",
                },
              ],
              operating: [
                {
                  id: -32171,
                  alternateId: "B6",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/B6.png",
                  name: "jetBlue",
                },
              ],
              operationType: "not_operated",
            },
            segments: [
              {
                id: "13554-12712-2508071155-2508071513--31781",
                origin: {
                  flightPlaceId: "LHR",
                  displayCode: "LHR",
                  parent: {
                    flightPlaceId: "LOND",
                    displayCode: "LON",
                    name: "London",
                    type: "City",
                  },
                  name: "London Heathrow",
                  type: "Airport",
                  country: "United Kingdom",
                },
                destination: {
                  flightPlaceId: "JFK",
                  displayCode: "JFK",
                  parent: {
                    flightPlaceId: "NYCA",
                    displayCode: "NYC",
                    name: "New York",
                    type: "City",
                  },
                  name: "New York John F. Kennedy",
                  type: "Airport",
                  country: "United States",
                },
                departure: "2025-08-07T11:55:00",
                arrival: "2025-08-07T15:13:00",
                durationInMinutes: 498,
                flightNumber: "4441",
                marketingCarrier: {
                  id: -31781,
                  name: "TAP Air Portugal",
                  alternateId: "TP",
                  allianceId: -31999,
                  displayCode: "TP",
                },
                operatingCarrier: {
                  id: -32171,
                  name: "jetBlue",
                  alternateId: "B6",
                  allianceId: 0,
                  displayCode: "B6",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
            ],
          },
        ],
        isSelfTransfer: false,
        isProtectedSelfTransfer: false,
        farePolicy: {
          isChangeAllowed: false,
          isPartiallyChangeable: false,
          isCancellationAllowed: false,
          isPartiallyRefundable: false,
        },
        fareAttributes: {},
        isMashUp: false,
        hasFlexibleOptions: false,
        score: 0.474875,
      },
      {
        id: "13554-2508071810--31927-1-12712-2508080920",
        price: {
          raw: 831.63,
          formatted: "$832",
          pricingOptionId: "n1RRKORa24EQ",
        },
        legs: [
          {
            id: "13554-2508071810--31927-1-12712-2508080920",
            origin: {
              id: "LHR",
              entityId: "95565050",
              name: "London Heathrow",
              displayCode: "LHR",
              city: "London",
              country: "United Kingdom",
              isHighlighted: false,
            },
            destination: {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
              displayCode: "JFK",
              city: "New York",
              country: "United States",
              isHighlighted: false,
            },
            durationInMinutes: 1210,
            stopCount: 1,
            isSmallestStops: false,
            departure: "2025-08-07T18:10:00",
            arrival: "2025-08-08T09:20:00",
            timeDeltaInDays: 1,
            carriers: {
              marketing: [
                {
                  id: -31927,
                  alternateId: "AT",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/AT.png",
                  name: "Royal Air Maroc",
                },
              ],
              operationType: "fully_operated",
            },
            segments: [
              {
                id: "13554-10622-2508071810-2508072130--31927",
                origin: {
                  flightPlaceId: "LHR",
                  displayCode: "LHR",
                  parent: {
                    flightPlaceId: "LOND",
                    displayCode: "LON",
                    name: "London",
                    type: "City",
                  },
                  name: "London Heathrow",
                  type: "Airport",
                  country: "United Kingdom",
                },
                destination: {
                  flightPlaceId: "CMN",
                  displayCode: "CMN",
                  parent: {
                    flightPlaceId: "CASA",
                    displayCode: "CAS",
                    name: "Casablanca",
                    type: "City",
                  },
                  name: "Casablanca Mohamed V.",
                  type: "Airport",
                  country: "Morocco",
                },
                departure: "2025-08-07T18:10:00",
                arrival: "2025-08-07T21:30:00",
                durationInMinutes: 200,
                flightNumber: "801",
                marketingCarrier: {
                  id: -31927,
                  name: "Royal Air Maroc",
                  alternateId: "AT",
                  allianceId: -32000,
                  displayCode: "AT",
                },
                operatingCarrier: {
                  id: -31927,
                  name: "Royal Air Maroc",
                  alternateId: "AT",
                  allianceId: -32000,
                  displayCode: "AT",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
              {
                id: "10622-12712-2508080630-2508080920--31927",
                origin: {
                  flightPlaceId: "CMN",
                  displayCode: "CMN",
                  parent: {
                    flightPlaceId: "CASA",
                    displayCode: "CAS",
                    name: "Casablanca",
                    type: "City",
                  },
                  name: "Casablanca Mohamed V.",
                  type: "Airport",
                  country: "Morocco",
                },
                destination: {
                  flightPlaceId: "JFK",
                  displayCode: "JFK",
                  parent: {
                    flightPlaceId: "NYCA",
                    displayCode: "NYC",
                    name: "New York",
                    type: "City",
                  },
                  name: "New York John F. Kennedy",
                  type: "Airport",
                  country: "United States",
                },
                departure: "2025-08-08T06:30:00",
                arrival: "2025-08-08T09:20:00",
                durationInMinutes: 470,
                flightNumber: "202",
                marketingCarrier: {
                  id: -31927,
                  name: "Royal Air Maroc",
                  alternateId: "AT",
                  allianceId: -32000,
                  displayCode: "AT",
                },
                operatingCarrier: {
                  id: -31927,
                  name: "Royal Air Maroc",
                  alternateId: "AT",
                  allianceId: -32000,
                  displayCode: "AT",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
            ],
          },
        ],
        isSelfTransfer: false,
        isProtectedSelfTransfer: false,
        farePolicy: {
          isChangeAllowed: false,
          isPartiallyChangeable: false,
          isCancellationAllowed: false,
          isPartiallyRefundable: false,
        },
        fareAttributes: {},
        isMashUp: false,
        hasFlexibleOptions: false,
        score: 0.423019,
      },
      {
        id: "13542-2508071640--31927-1-12712-2508080920",
        price: {
          raw: 792.09,
          formatted: "$793",
          pricingOptionId: "QWQUWTFSjuIa",
        },
        legs: [
          {
            id: "13542-2508071640--31927-1-12712-2508080920",
            origin: {
              id: "LGW",
              entityId: "95565051",
              name: "London Gatwick",
              displayCode: "LGW",
              city: "London",
              country: "United Kingdom",
              isHighlighted: false,
            },
            destination: {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
              displayCode: "JFK",
              city: "New York",
              country: "United States",
              isHighlighted: false,
            },
            durationInMinutes: 1300,
            stopCount: 1,
            isSmallestStops: false,
            departure: "2025-08-07T16:40:00",
            arrival: "2025-08-08T09:20:00",
            timeDeltaInDays: 1,
            carriers: {
              marketing: [
                {
                  id: -31927,
                  alternateId: "AT",
                  logoUrl:
                    "https://logos.skyscnr.com/images/airlines/favicon/AT.png",
                  name: "Royal Air Maroc",
                },
              ],
              operationType: "fully_operated",
            },
            segments: [
              {
                id: "13542-10622-2508071640-2508071955--31927",
                origin: {
                  flightPlaceId: "LGW",
                  displayCode: "LGW",
                  parent: {
                    flightPlaceId: "LOND",
                    displayCode: "LON",
                    name: "London",
                    type: "City",
                  },
                  name: "London Gatwick",
                  type: "Airport",
                  country: "United Kingdom",
                },
                destination: {
                  flightPlaceId: "CMN",
                  displayCode: "CMN",
                  parent: {
                    flightPlaceId: "CASA",
                    displayCode: "CAS",
                    name: "Casablanca",
                    type: "City",
                  },
                  name: "Casablanca Mohamed V.",
                  type: "Airport",
                  country: "Morocco",
                },
                departure: "2025-08-07T16:40:00",
                arrival: "2025-08-07T19:55:00",
                durationInMinutes: 195,
                flightNumber: "803",
                marketingCarrier: {
                  id: -31927,
                  name: "Royal Air Maroc",
                  alternateId: "AT",
                  allianceId: -32000,
                  displayCode: "AT",
                },
                operatingCarrier: {
                  id: -31927,
                  name: "Royal Air Maroc",
                  alternateId: "AT",
                  allianceId: -32000,
                  displayCode: "AT",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
              {
                id: "10622-12712-2508080630-2508080920--31927",
                origin: {
                  flightPlaceId: "CMN",
                  displayCode: "CMN",
                  parent: {
                    flightPlaceId: "CASA",
                    displayCode: "CAS",
                    name: "Casablanca",
                    type: "City",
                  },
                  name: "Casablanca Mohamed V.",
                  type: "Airport",
                  country: "Morocco",
                },
                destination: {
                  flightPlaceId: "JFK",
                  displayCode: "JFK",
                  parent: {
                    flightPlaceId: "NYCA",
                    displayCode: "NYC",
                    name: "New York",
                    type: "City",
                  },
                  name: "New York John F. Kennedy",
                  type: "Airport",
                  country: "United States",
                },
                departure: "2025-08-08T06:30:00",
                arrival: "2025-08-08T09:20:00",
                durationInMinutes: 470,
                flightNumber: "202",
                marketingCarrier: {
                  id: -31927,
                  name: "Royal Air Maroc",
                  alternateId: "AT",
                  allianceId: -32000,
                  displayCode: "AT",
                },
                operatingCarrier: {
                  id: -31927,
                  name: "Royal Air Maroc",
                  alternateId: "AT",
                  allianceId: -32000,
                  displayCode: "AT",
                },
                transportMode: "TRANSPORT_MODE_FLIGHT",
              },
            ],
          },
        ],
        isSelfTransfer: false,
        isProtectedSelfTransfer: false,
        farePolicy: {
          isChangeAllowed: false,
          isPartiallyChangeable: false,
          isCancellationAllowed: false,
          isPartiallyRefundable: false,
        },
        fareAttributes: {},
        tags: ["third_cheapest"],
        isMashUp: false,
        hasFlexibleOptions: false,
        score: 0.413582,
      },
    ],
    messages: [],
    filterStats: {
      duration: {
        min: 459,
        max: 1300,
        multiCityMin: 459,
        multiCityMax: 1300,
      },
      total: 10,
      hasCityOpenJaw: false,
      multipleCarriers: {
        minPrice: "$573",
        rawMinPrice: null,
      },
      airports: [
        {
          city: "London",
          airports: [
            {
              id: "LGW",
              entityId: "95565051",
              name: "London Gatwick",
            },
            {
              id: "LHR",
              entityId: "95565050",
              name: "London Heathrow",
            },
          ],
        },
        {
          city: "New York",
          airports: [
            {
              id: "JFK",
              entityId: "95565058",
              name: "New York John F. Kennedy",
            },
          ],
        },
      ],
      carriers: [
        {
          id: -32677,
          alternateId: "AF",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/AF.png",
          name: "Air France",
          minPrice: "$2,695",
          allianceId: -31998,
        },
        {
          id: -31899,
          alternateId: "S4",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/S4.png",
          name: "Azores Airlines",
          allianceId: 0,
        },
        {
          id: -30842,
          alternateId: "~D",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/%7ED.png",
          name: "Hahn Air Technologies",
          minPrice: "$830",
          allianceId: 0,
        },
        {
          id: -32171,
          alternateId: "B6",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/B6.png",
          name: "jetBlue",
          minPrice: "$1,145",
          allianceId: 0,
        },
        {
          id: -30598,
          alternateId: "I)",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/I%29.png",
          name: "Norse Atlantic Airways (UK)",
          minPrice: "$794",
          allianceId: 0,
        },
        {
          id: -31927,
          alternateId: "AT",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/AT.png",
          name: "Royal Air Maroc",
          minPrice: "$793",
          allianceId: -32000,
        },
        {
          id: -31781,
          alternateId: "TP",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/TP.png",
          name: "TAP Air Portugal",
          minPrice: "$1,315",
          allianceId: -31999,
        },
        {
          id: -31697,
          alternateId: "VS",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/VS.png",
          name: "Virgin Atlantic",
          minPrice: "$2,747",
          allianceId: -31998,
        },
        {
          id: -31685,
          alternateId: "07",
          logoUrl: "https://logos.skyscnr.com/images/airlines/favicon/07.png",
          name: "Vueling Airlines",
          allianceId: 0,
        },
      ],
      stopPrices: {
        direct: {
          isPresent: true,
          formattedPrice: "$794",
          rawPrice: 794,
        },
        one: {
          isPresent: true,
          formattedPrice: "$793",
          rawPrice: 793,
        },
        twoOrMore: {
          isPresent: true,
          formattedPrice: "$573",
          rawPrice: 573,
        },
      },
      alliances: [
        {
          id: -32000,
          name: "OneWorld",
        },
        {
          id: -31999,
          name: "Star Alliance",
        },
        {
          id: -31998,
          name: "SkyTeam",
        },
      ],
    },
    flightsSessionId: "06ca7fce-4357-4748-adb5-8c27ea62df75",
    destinationImageUrl:
      "https://content.skyscnr.com/m/3719e8f4a5daf43d/original/Flights-Placeholder.jpg",
  },
};
export const searchFlights = createAsyncThunk(
  "flights/searchFlights",
  async (params, { rejectWithValue }) => {
    try {
      //api giving error because limit exceeded for thid month that is why i have used dummy data

      // const response = await axiosInstance.get("/flights/searchFlights", {
      //   params, // directly pass the entire params object
      // });
      //  return response.data;
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Flight search failed");
    }
  }
);

// Slice
const flightSlice = createSlice({
  name: "flights",
  initialState: {
    data: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    clearFlights: (state) => {
      state.data = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchFlights.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchFlights.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(searchFlights.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearFlights } = flightSlice.actions;
export default flightSlice.reducer;
