import { DestinationConfig } from "../types/config";

export const destinations: DestinationConfig = {
  india: {
    name: "India",
    image: "/images/TajMahal.jpeg",
    states: {
      karnataka: {
        name: "Karnataka",
        cities: {
          coorg: {
            name: "Coorg",
            articles: [
              {
                id: "1",
                title: "Top 5 places to see in COORG",
                slug: "Coorg_places",
                thumbnail: "",
                content: "",
              },
            ],
          },
        },
      },
    },
  },
  singapore: {
    name: "Singapore",
    image: "/images/Singapore.jpeg",
    states: {},
  },
  thailand: {
    name: "Thailand",
    image: "/images/Thailand.jpeg",
    states: {
      phuket: {
        name: "Phuket",
        cities: {},
      },
    },
  },
  vietnam: {
    name: "Vietnam",
    image: "/images/vietnam.jpeg",
    states: {
      Hanoi: {
        name: "Hanoi",
        cities: {},
      },
    },
  },
  usa: {
    name: "USA",
    image: "/images/usa.jpeg",
    states: {
      california: {
        name: "California",
        cities: {
          SanFrancisco: {
            name: "SanFrancisco",
            articles: [
              {
                id: "1",
                title: "Top 5 places to see in San Francisco",
                slug: "San_Francisco_places",
                thumbnail: "",
                content: "",
              },
            ],
          },
        },
      },
    },
  },
  dubai: {
    name: "Dubai",
    image: "/images/Dubai.jpeg",
    states: {},
  },
};
