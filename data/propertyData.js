// ./data/propertyData.js
// -------------------------------------
// Seeds Property collection if empty
// -------------------------------------

import PropertyModel from "../models/PropertyModel.js";



const PROPERTY_SEED_DATA = [
    {
        "projectName": "Ivory County",
        "projectLocation": "Sector 115, Noida",
        "slug": "ivory-county-sector-115-noida",
        "mapLink": "https://www.99acres.com/ivory-county-sector-115-noida-npxid-r400436",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹3.56 - 4.3 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹4.77 - 8.71 Cr"
            },
            {
                "type": "5 BHK Apartment",
                "price": "₹12.84 Cr"
            }
        ],
        "nearby": [
            "FNG Expressway",
            "Apex Multispeciality Hospital"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Ivory County",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Ivory County",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Ivory County",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Ivory County",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Ivory County",
                "url": "https://newprojects.99acres.com/projects/county_group/county_115/images/bdleita_1733915845_537104231_med.jpg"
            }
        ]
    },
    {
        "projectName": "ATS Picturesque Reprieves",
        "projectLocation": "Sector 152, Noida",
        "slug": "ats-picturesque-reprieves-sector-152-noida",
        "mapLink": "https://www.99acres.com/ats-picturesque-reprieves-sector-152-noida-npxid-r269397",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹2.78 - 3.76 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹4.8 - 5.12 Cr"
            }
        ],
        "nearby": [
            "Noida-Greater Noida Expressway",
            "Rohtas Matrix TechnoSquare"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "ATS Picturesque Reprieves",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "ATS Picturesque Reprieves",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "ATS Picturesque Reprieves",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "ATS Picturesque Reprieves",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "ATS Picturesque Reprieves",
                "url": "https://newprojects.99acres.com/projects/ats_infrastructure/ats_picturesque_reprieves/images/t0kipwp_1753352764_622923861_med.jpg"
            }
        ]
    },
    {
        "projectName": "Nimbus The Arista Luxe",
        "projectLocation": "Sector 168, Noida",
        "slug": "nimbus-the-arista-luxe-sector-168-noida",
        "mapLink": "https://www.99acres.com/nimbus-the-arista-luxe-sector-168-noida-npxid-r449925",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹4.24 - 4.31 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹6.2 - 8.05 Cr"
            },
            {
                "type": "5 BHK Apartment",
                "price": "₹10.05 Cr"
            }
        ],
        "nearby": [
            "Noida International Airport",
            "Budha International Circuit"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Nimbus The Arista Luxe",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Nimbus The Arista Luxe",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Nimbus The Arista Luxe",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Nimbus The Arista Luxe",
                "url": "https://static.99acres.com/universalapp/img/Activity.png"
            },
            {
                "title": "Nimbus The Arista Luxe",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Nimbus The Arista Luxe",
                "url": "https://newprojects.99acres.com/projects/nimbus_group/nimbus_the_arista_luxe/images/tutds6w_1754470858_629154149_med.jpg"
            }
        ]
    },
    {
        "projectName": "M3M Jacob And Co Residences",
        "projectLocation": "Sector 97, Noida",
        "slug": "m3m-jacob-and-co-residences-sector-97-noida",
        "mapLink": "https://www.99acres.com/m3m-jacob-and-co-residences-sector-97-noida-npxid-r450099",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹6.14 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹11.26 - 11.81 Cr"
            },
            {
                "type": "5 BHK Apartment",
                "price": "₹19.1 - 20.77 Cr"
            }
        ],
        "nearby": [
            "Mall Of Noida",
            "Noida Expressway"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "M3M Jacob And Co Residences",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "M3M Jacob And Co Residences",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "M3M Jacob And Co Residences",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "M3M Jacob And Co Residences",
                "url": "https://newprojects.99acres.com/projects/m3m_india/m3m_jacob_and_co/images/gi2uqbc_1763387010_674162207_med.jpg"
            }
        ]
    },
    {
        "projectName": "L&T Green Reserve",
        "projectLocation": "Sector 128, Noida",
        "slug": "l-t-green-reserve-sector-128-noida",
        "mapLink": "https://www.99acres.com/l-t-green-reserve-sector-128-noida-npxid-r450425",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹6.24 - 7.33 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹7.82 - 8.53 Cr"
            }
        ],
        "nearby": [
            "Mall Of Noida",
            "Noida Greater Expressway"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "L&T Green Reserve",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "L&T Green Reserve",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "L&T Green Reserve",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "L&T Green Reserve",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "L&T Green Reserve",
                "url": "https://newprojects.99acres.com/projects/l_and_t_realty/l_and_t_uber_luxury_residencies/images/jvdcn0t_1761216786_663140191_med.jpg"
            }
        ]
    },
    {
        "projectName": "Godrej Tropical Isle",
        "projectLocation": "Sector 146, Noida",
        "slug": "godrej-tropical-isle-sector-146-noida",
        "mapLink": "https://www.99acres.com/godrej-tropical-isle-sector-146-noida-npxid-r409753",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹2.66 - 3.86 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹5.51 - 7.93 Cr"
            }
        ],
        "nearby": [
            "Noida Sector 146 Metro Station",
            "Noida-Greater Noida Expy"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Godrej Tropical Isle",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Godrej Tropical Isle",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Godrej Tropical Isle",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Godrej Tropical Isle",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Godrej Tropical Isle",
                "url": "https://newprojects.99acres.com/projects/godrej_properties/godrej_146/images/td9swvk_1690375579_435911190_med.jpg"
            }
        ]
    },
    {
        "projectName": "NBCC Aspire Silicon City",
        "projectLocation": "Sector 76, Noida",
        "slug": "nbcc-aspire-silicon-city-sector-76-noida",
        "mapLink": "https://www.99acres.com/nbcc-aspire-silicon-city-sector-76-noida-npxid-r443931",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹4.45 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹5.35 - 8.42 Cr"
            }
        ],
        "nearby": [
            "Sector 76 Metro Station",
            "Spectrum Metro Mall"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "NBCC Aspire Silicon City",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "NBCC Aspire Silicon City",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "NBCC Aspire Silicon City",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "NBCC Aspire Silicon City",
                "url": "https://newprojects.99acres.com/projects/nbcc_india/nbcc_aspire_silicon_city/images/robhh9j_1747383942_596503561_med.jpg"
            }
        ]
    },
    {
        "projectName": "Lucky Wow Monk",
        "projectLocation": "Noida Extension",
        "slug": "lucky-wow-monk-noida-extension",
        "mapLink": "https://www.99acres.com/lucky-wow-monk-noida-extension-noida-npxid-r450624",
        "pricing": [
            {
                "type": "2 BHK Independent Floor",
                "price": "₹52.88 L"
            },
            {
                "type": "3 BHK Independent Floor",
                "price": "₹77.99 - 79.99 L"
            },
            {
                "type": "4 BHK Independent Floor",
                "price": "₹97.99 L"
            }
        ],
        "nearby": [],
        "amenities": [],
        "photos": [
            {
                "title": "Lucky Wow Monk",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Lucky Wow Monk",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Lucky Wow Monk",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "M3M The Cullinan",
        "projectLocation": "Sector 94, Noida",
        "slug": "m3m-the-cullinan-sector-94-noida",
        "mapLink": "https://www.99acres.com/m3m-the-cullinan-sector-94-noida-npxid-r410631",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹8.8 - 8.99 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹11.55 - 11.87 Cr"
            },
            {
                "type": "5 BHK Apartment",
                "price": "₹17.8 - 18.65 Cr"
            }
        ],
        "nearby": [
            "Noida-Greater Noida Expressway",
            "Amity University Noida"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "M3M The Cullinan",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "M3M The Cullinan",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "M3M The Cullinan",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "M3M The Cullinan",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "M3M The Cullinan",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "ATS Kingston Heath",
        "projectLocation": "Sector 150, Noida",
        "slug": "ats-kingston-heath-sector-150-noida",
        "mapLink": "https://www.99acres.com/ats-kingston-heath-sector-150-noida-npxid-r376821",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹3.76 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹5.28 Cr"
            }
        ],
        "nearby": [
            "9 hole Golf Course",
            "Noida Sector 148 Metro Station"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "ATS Kingston Heath",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "ATS Kingston Heath",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "ATS Kingston Heath",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "ATS Kingston Heath",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "ATS Kingston Heath",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "Godrej Woods",
        "projectLocation": "Sector 43, Noida",
        "slug": "godrej-woods-sector-43-noida",
        "mapLink": "https://www.99acres.com/godrej-woods-sector-43-noida-npxid-r374312",
        "pricing": [
            {
                "type": "2 BHK Apartment",
                "price": "₹1.22 - 2.1 Cr"
            },
            {
                "type": "3 BHK Apartment",
                "price": "₹1.75 - 7.3 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹2.55 - 9.66 Cr"
            },
            {
                "type": "5 BHK Apartment",
                "price": "₹5.3 - 7.51 Cr"
            }
        ],
        "nearby": [
            "Ryan International School, Sector 39",
            "Botanical Garden Metro Station"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Godrej Woods",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Godrej Woods",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Godrej Woods",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Godrej Woods",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Godrej Woods",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "Ace Mahagun Medalleo",
        "projectLocation": "Sector 107, Noida",
        "slug": "ace-mahagun-medalleo-sector-107-noida",
        "mapLink": "https://www.99acres.com/ace-mahagun-medalleo-sector-107-noida-npxid-r397844",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹5.25 - 5.41 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹6.24 - 15.64 Cr"
            }
        ],
        "nearby": [
            "Yatharth Super Specialty Hospital",
            "Regenta Central Hotel"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Ace Mahagun Medalleo",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Ace Mahagun Medalleo",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Ace Mahagun Medalleo",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Ace Mahagun Medalleo",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Ace Mahagun Medalleo",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "A1 Tower",
        "projectLocation": "Sector 73, Noida",
        "slug": "a1-tower-sector-73-noida",
        "mapLink": "https://www.99acres.com/a1-tower-sector-73-noida-npxid-r435902",
        "pricing": [
            {
                "type": "2 BHK Apartment",
                "price": "₹40.01 L"
            },
            {
                "type": "3 BHK Apartment",
                "price": "₹57.93 - 60 L"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹73 - 75.15 L"
            }
        ],
        "nearby": [],
        "amenities": [],
        "photos": [
            {
                "title": "A1 Tower",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "A1 Tower",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "A1 Tower",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "A1 Tower",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "Clove County",
        "projectLocation": "Sector 151, Noida",
        "slug": "clove-county-sector-151-noida",
        "mapLink": "https://www.99acres.com/clove-county-sector-151-noida-npxid-r441220",
        "pricing": [
            {
                "type": "4 BHK Apartment",
                "price": "₹7.34 Cr"
            },
            {
                "type": "5 BHK Apartment",
                "price": "₹10.02 - 12.03 Cr"
            }
        ],
        "nearby": [
            "Sparsh International School",
            "Gautam Buddha University"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Clove County",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Clove County",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Clove County",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Clove County",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "ATS Pristine",
        "projectLocation": "Sector 150, Noida",
        "slug": "ats-pristine-sector-150-noida",
        "mapLink": "https://www.99acres.com/ats-pristine-sector-150-noida-npxid-r10130",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹2.1 - 3.57 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹4.65 - 5.12 Cr"
            },
            {
                "type": "5 BHK Apartment",
                "price": "₹5.6 Cr"
            }
        ],
        "nearby": [
            "Greater Noida Expressway",
            "Noida Sector 148 Metro Station"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "ATS Pristine",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "ATS Pristine",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "ATS Pristine",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "ATS Pristine",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "ATS Pristine",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            },
            {
                "title": "ATS Pristine",
                "url": "https://static.99acres.com/universalapp/img/StarNew.png"
            }
        ]
    },
    {
        "projectName": "Godrej Riverine",
        "projectLocation": "Sector 44, Noida",
        "slug": "godrej-riverine-sector-44-noida",
        "mapLink": "https://www.99acres.com/godrej-riverine-sector-44-noida-npxid-r431964",
        "pricing": [
            {
                "type": "4 BHK Apartment",
                "price": "₹9.35 - 11.6 Cr"
            }
        ],
        "nearby": [
            "Noida Golf Course",
            "The Great India Place, Noida"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Godrej Riverine",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Godrej Riverine",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Godrej Riverine",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Godrej Riverine",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Godrej Riverine",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "Godrej Nest",
        "projectLocation": "Sector 150, Noida",
        "slug": "godrej-nest-sector-150-noida",
        "mapLink": "https://www.99acres.com/godrej-nest-sector-150-noida-npxid-r290685",
        "pricing": [
            {
                "type": "2 BHK Apartment",
                "price": "₹1.25 - 1.81 Cr"
            },
            {
                "type": "3 BHK Apartment",
                "price": "₹2.4 - 3.48 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹3.44 - 4.6 Cr"
            }
        ],
        "nearby": [
            "9 hole Golf Course",
            "Noida Greater Noida Expressway"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Godrej Nest",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Godrej Nest",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Godrej Nest",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Godrej Nest",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Godrej Nest",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "ABA Cleo County",
        "projectLocation": "Sector 121, Noida",
        "slug": "aba-cleo-county-sector-121-noida",
        "mapLink": "https://www.99acres.com/aba-cleo-county-sector-121-noida-npxid-r2274",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹2.57 - 3.93 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹4.65 - 8.46 Cr"
            }
        ],
        "nearby": [
            "Kailash Hospital",
            "Sapphire International School"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "ABA Cleo County",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "ABA Cleo County",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "ABA Cleo County",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "ABA Cleo County",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "ABA Cleo County",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            },
            {
                "title": "ABA Cleo County",
                "url": "https://static.99acres.com/universalapp/img/StarNew.png"
            }
        ]
    },
    {
        "projectName": "County 107",
        "projectLocation": "Sector 107, Noida",
        "slug": "county-107-sector-107-noida",
        "mapLink": "https://www.99acres.com/county-107-sector-107-noida-npxid-r327273",
        "pricing": [
            {
                "type": "4 BHK Apartment",
                "price": "₹8.5 - 11.99 Cr"
            },
            {
                "type": "5 BHK Apartment",
                "price": "₹16.99 Cr"
            }
        ],
        "nearby": [
            "Pathways School Noida",
            "Noida Sector 101 Metro Station"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "County 107",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "County 107",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "County 107",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "County 107",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "County 107",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            },
            {
                "title": "County 107",
                "url": "https://static.99acres.com/universalapp/img/StarNew.png"
            }
        ]
    },
    {
        "projectName": "Godrej Nurture",
        "projectLocation": "Sector 150, Noida",
        "slug": "godrej-nurture-sector-150-noida",
        "mapLink": "https://www.99acres.com/godrej-nurture-sector-150-noida-npxid-r318275",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹2.9 - 4.34 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹5.09 - 5.72 Cr"
            }
        ],
        "nearby": [
            "9 hole Golf Course",
            "Greater Valley School"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Godrej Nurture",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Godrej Nurture",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Godrej Nurture",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Godrej Nurture",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Godrej Nurture",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "Amrapali Silicon City",
        "projectLocation": "Sector 76, Noida",
        "slug": "amrapali-silicon-city-sector-76-noida",
        "mapLink": "https://www.99acres.com/amrapali-silicon-city-sector-76-noida-npxid-r769",
        "pricing": [
            {
                "type": "2 BHK Apartment",
                "price": "₹93.23 L - 1.23 Cr"
            },
            {
                "type": "3 BHK Apartment",
                "price": "₹1.35 - 1.8 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹2.55 Cr"
            }
        ],
        "nearby": [
            "Noida Sector 76 Metro Station",
            "Hyde Park Crown"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Amrapali Silicon City",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Amrapali Silicon City",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Amrapali Silicon City",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Amrapali Silicon City",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "Samridhi Luxuriya Avenue",
        "projectLocation": "Sector 150, Noida",
        "slug": "samridhi-luxuriya-avenue-sector-150-noida",
        "mapLink": "https://www.99acres.com/samridhi-luxuriya-avenue-sector-150-noida-npxid-r205109",
        "pricing": [
            {
                "type": "2 BHK Apartment",
                "price": "₹1.42 - 1.52 Cr"
            },
            {
                "type": "3 BHK Apartment",
                "price": "₹1.68 - 2.25 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹5.1 Cr"
            }
        ],
        "nearby": [
            "Shaheed Bhagat Singh Park",
            "Yamuna Expressway"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Samridhi Luxuriya Avenue",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Samridhi Luxuriya Avenue",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Samridhi Luxuriya Avenue",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Samridhi Luxuriya Avenue",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Samridhi Luxuriya Avenue",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            },
            {
                "title": "Samridhi Luxuriya Avenue",
                "url": "https://static.99acres.com/universalapp/img/StarNew.png"
            }
        ]
    },
    {
        "projectName": "Godrej Palm Retreat",
        "projectLocation": "Sector 150, Noida",
        "slug": "godrej-palm-retreat-sector-150-noida",
        "mapLink": "https://www.99acres.com/godrej-palm-retreat-sector-150-noida-npxid-r333137",
        "pricing": [
            {
                "type": "1 BHK Apartment",
                "price": "₹1.08 Cr"
            },
            {
                "type": "2 BHK Apartment",
                "price": "₹1.34 - 2.12 Cr"
            },
            {
                "type": "3 BHK Apartment",
                "price": "₹2.07 - 3.34 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹3.44 - 4.21 Cr"
            }
        ],
        "nearby": [
            "Shaheed Bhagat Singh Park",
            "Gairathi Cricket Stadium"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Godrej Palm Retreat",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Godrej Palm Retreat",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Godrej Palm Retreat",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Godrej Palm Retreat",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Godrej Palm Retreat",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "Ivy County",
        "projectLocation": "Sector 75, Noida",
        "slug": "ivy-county-sector-75-noida",
        "mapLink": "https://www.99acres.com/ivy-county-sector-75-noida-npxid-r341813",
        "pricing": [
            {
                "type": "3 BHK Apartment",
                "price": "₹2.95 - 3.85 Cr"
            },
            {
                "type": "4 BHK Apartment",
                "price": "₹4.8 Cr"
            }
        ],
        "nearby": [
            "Spectrum Metro Mall",
            "Sector 50 Noida Metro Station"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Ivy County",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Ivy County",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Ivy County",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Ivy County",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Ivy County",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            }
        ]
    },
    {
        "projectName": "Gulshan Dynasty",
        "projectLocation": "Sector 144, Noida",
        "slug": "gulshan-dynasty-sector-144-noida",
        "mapLink": "https://www.99acres.com/gulshan-dynasty-sector-144-noida-npxid-r344889",
        "pricing": [
            {
                "type": "4 BHK Apartment",
                "price": "₹6 Cr"
            }
        ],
        "nearby": [
            "Greater Noida Express Highway",
            "Noida Sector 143 Metro Station"
        ],
        "amenities": [],
        "photos": [
            {
                "title": "Gulshan Dynasty",
                "url": "https://static.99acres.com/universalapp/img/rera.png"
            },
            {
                "title": "Gulshan Dynasty",
                "url": "https://static.99acres.com/universalapp/img/NBZ.png"
            },
            {
                "title": "Gulshan Dynasty",
                "url": "https://static.99acres.com/universalapp/img/d3.png"
            },
            {
                "title": "Gulshan Dynasty",
                "url": "https://static.99acres.com/universalapp/img/Shortlist.png"
            },
            {
                "title": "Gulshan Dynasty",
                "url": "https://static.99acres.com/universalapp/img/noImageBg.svg"
            },
            {
                "title": "Gulshan Dynasty",
                "url": "https://static.99acres.com/universalapp/img/StarNew.png"
            }
        ]
    }
]


/**
 * Seed function
 * Call this once after DB connection
 */
export async function seedPropertiesIfEmpty() {
  try {
    const count = await PropertyModel.countDocuments();

    if (count > 0) {
      console.log("ℹ️ Property collection already has data. Skipping seed.");
      return;
    }

    await PropertyModel.insertMany(PROPERTY_SEED_DATA);
    console.log("✅ Property collection seeded successfully.");
  } catch (error) {
    console.error("❌ Error seeding property data:", error.message);
  }
}