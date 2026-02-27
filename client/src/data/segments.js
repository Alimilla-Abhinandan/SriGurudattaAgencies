import tiles from "../assets/tiles.png"
import pipes from "../assets/pipes.jpg"
import pumps from "../assets/pumps.jpeg"
import bathroom_fittings from "../assets/bathroom_fittings.png"
import sprinklers from "../assets/sprinklers.png"
import construction from "../assets/construction.png"
import kitchen from "../assets/kitchen.png"
import tanks from "../assets/tanks.png"
export const segments = [
    {
        id: 1,
        name: "Bathroom Fittings & Sanitaryware",
        products: [
            "Bath Fittings (Taps, Showers, Cocks)",
            "Commodes & Sanitaryware",
            "Wash Basins & Counter Tops",
            "Bath Tubs & Wellness Products",
            "Electric Geysers / Water Heaters",
            "Kitchen Chimneys & Gas Stoves",
            "Polymer Taps & Bathroom Accessories",
        ],
        brands: [
            "Jaquar (Florentine, Continental, Aria Series)",
            "Hindware",
            "Watertec",
            "Surya",
        ],
        image: bathroom_fittings,
    },
    {
        id: 2,
        name: "Tiles & Surface Materials",
        products: [
            "Floor Tiles (PVT, GVT, Ceramic)",
            "Wall Tiles",
            "Counter Tops & Kitchen Platforms",
            "Wall Cladding & Accent Tiles",
        ],
        applications: [
            "Living Room",
            "Bedroom",
            "Bathroom",
            "Kitchen / Wash Area",
            "Pooja Room",
            "Balcony",
            "Parking",
            "Lawn & Outdoor",
            "Steps & Staircase",
            "All Other Rooms",
        ],
        brands: [
            "Kajaria",
        ],
        image: tiles,
    },
    {
        id: 3,
        name: "Plumbing Systems & Pipes",
        products: [
            "PVC / CPVC / UPVC Pipes (½\" to 2\")",
            "SWR Drainage Pipes",
            "Agricultural & Poultry PVC Pipes",
            "HDPE Pipes",
            "Pipe Fittings (Elbows, Tees, FTAs, MTAs, Union Joints, Couplings, T. Nipples)",
        ],
        brands: [
            "Ashirwad",
            "Nandi",
            "Godavari",
        ],
        image: pipes,
    },
    {
        id: 4,
        name: "Pumps & Motors",
        products: [
            "Domestic Pumps",
            "Agricultural Pumps",
            "Industrial Motors",
            "Single Phase & Three Phase Motors",
        ],
        brands: [
            "CRI Pumps",
        ],
        image: pumps,
    },
    {
        id: 5,
        name: "Construction & Waterproofing Solutions",
        products: [
            "Waterproofing Chemicals",
            "Tile Adhesives & Bonding Agents",
            "Grouts & Joint Fillers",
            "Surface Sealants & Repair Compounds",
            "White Cement & Wall Putty",
        ],
        brands: [
            "Fosroc",
            "MYK Laticrete",
            "Birla White",
        ],
        image: construction,
    },
    {
        id: 6,
        name: "Irrigation Systems",
        products: [
            "Drip Irrigation Systems",
            "Sprinkler Systems",
            "Agricultural PVC / HDPE Networks",
        ],
        brands: [
            "Nandi",
            "Others",
        ],
        image: sprinklers,
    },
    {
        id: 7,
        name: "Electrical & Kitchen Appliances",
        products: [
            "Electric Geysers / Water Heaters",
            "Kitchen Chimneys",
            "Gas Stoves / Cooktops",
        ],
        brands: [
            "Jaquar",
            "Hindware",
        ],
        image: kitchen,
    },
    {
        id: 8,
        name: "Water Storage Solutions",
        products: [
            "Overhead Water Tanks (2-layer, 3-layer, 4-layer)",
            "Underground Tanks",
        ],
        brands: [
            "Vectus",
            "Sintex",
            "Ashirwad",
            "Watertec",
        ],
        image: tanks,
    },
];
