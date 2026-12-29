import type { GetAllPropertyCategoryFeatureMappingDTO } from '../(dto)/properties_registration_dto'

/**
 * Verified backend-supported property category feature mappings used as fallback
 * when the local backend database has no seeded master mappings.
 */
export const DEFAULT_PROPERTY_FEATURE_MAPPINGS: Record<string, GetAllPropertyCategoryFeatureMappingDTO> = {
  "f058a5f0-5279-4465-bf9f-4ff4b6c6f9b7": {
    "property_category_id": "f058a5f0-5279-4465-bf9f-4ff4b6c6f9b7",
    "property_category_name": "House",
    "mappings": [
      {
        "feature_category_id": "f342af71-2e5d-4901-90c2-b4a035b145c2",
        "feature_category_name": "Number of Bedrooms (BHK)",
        "feature_category_code": "house_bedrooms",
        "description": "Select number of bedrooms",
        "input_type": "single_select",
        "feature_group_id": "e4218f16-bab1-47da-b60c-fb27ec7b3453",
        "feature_group_name": "Structure Features",
        "feature_group_sort_order": 10,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "c1155bb3-8f87-4011-9a23-e10540625451",
            "name": "1 BHK",
            "value": "1",
            "icon": "Bed",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "3c47e5f4-4fb2-4747-8976-d5ae1f4c8ede",
            "name": "2 BHK",
            "value": "2",
            "icon": "Bed",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "3f6a6163-5295-4a88-8007-ad596c7228d5",
            "name": "3 BHK",
            "value": "3",
            "icon": "Bed",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "05d4f2fb-5a2d-4ef3-af6d-d513efab9113",
            "name": "4 BHK",
            "value": "4",
            "icon": "Bed",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "4fb4be7c-7ba2-4022-85c2-80897451824c",
            "name": "5 BHK",
            "value": "5",
            "icon": "Bed",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "3e8fe8ef-28cc-4a94-8810-3eb5f9133ada",
            "name": "5+ BHK",
            "value": "5+",
            "icon": "Bed",
            "sort_order": 60,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "7737ca98-8b84-4e0f-b63d-009c18e4b049",
        "feature_category_name": "Number of Bathrooms",
        "feature_category_code": "house_bathrooms",
        "description": "Select number of bathrooms",
        "input_type": "single_select",
        "feature_group_id": "e4218f16-bab1-47da-b60c-fb27ec7b3453",
        "feature_group_name": "Structure Features",
        "feature_group_sort_order": 10,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "414491b4-9e11-4a37-ae70-74031c70ddf0",
            "name": "1",
            "value": "1",
            "icon": "Bath",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "a6732924-6846-4a73-9df3-3cc18d62b69e",
            "name": "2",
            "value": "2",
            "icon": "Bath",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "2ef01dd0-47d0-47f4-a619-23bffd1a1a56",
            "name": "3",
            "value": "3",
            "icon": "Bath",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "7445e1a5-9431-48c3-9ff5-a6e72bdef47d",
            "name": "4",
            "value": "4",
            "icon": "Bath",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "1cf2c2a6-7fea-415d-b7df-ae171920d0fc",
            "name": "5+",
            "value": "5+",
            "icon": "Bath",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "a2579f55-96b9-4c7f-85c4-9eb03f0a461f",
        "feature_category_name": "Built-up Area",
        "feature_category_code": "house_builtup_area",
        "description": "Total built-up area in sqft",
        "input_type": "numeric",
        "feature_group_id": "e4218f16-bab1-47da-b60c-fb27ec7b3453",
        "feature_group_name": "Structure Features",
        "feature_group_sort_order": 10,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": []
      },
      {
        "feature_category_id": "a2d5aad9-16df-4f43-819d-0feef586d75e",
        "feature_category_name": "Car Parking",
        "feature_category_code": "house_car_parking",
        "description": "Number of car parking spaces",
        "input_type": "single_select",
        "feature_group_id": "e4218f16-bab1-47da-b60c-fb27ec7b3453",
        "feature_group_name": "Structure Features",
        "feature_group_sort_order": 10,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 40,
        "is_active": true,
        "options": [
          {
            "id": "a232c6aa-12c0-4012-ac51-48e4f84b74ef",
            "name": "None",
            "value": "0",
            "icon": "Car",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "d1b2977d-fa9e-40d2-9536-8b00b91b40a8",
            "name": "1",
            "value": "1",
            "icon": "Car",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "72ac6f78-99e2-4fa0-9916-6e1442547ec5",
            "name": "2",
            "value": "2",
            "icon": "Car",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "7ee4d6e9-5596-46a6-8f3f-79ce03c9a6a0",
            "name": "3+",
            "value": "3+",
            "icon": "Car",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "f8eae40a-ad36-4622-9e63-537aeb1662f2",
        "feature_category_name": "Balcony",
        "feature_category_code": "house_balcony",
        "description": "Number of balconies",
        "input_type": "single_select",
        "feature_group_id": "e4218f16-bab1-47da-b60c-fb27ec7b3453",
        "feature_group_name": "Structure Features",
        "feature_group_sort_order": 10,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 50,
        "is_active": true,
        "options": [
          {
            "id": "537f8b13-75a2-46fe-a732-d958415eaf6f",
            "name": "None",
            "value": "0",
            "icon": "Home",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "93dac8fb-76c2-4e7b-b3ad-cdbd0a1b42ca",
            "name": "1",
            "value": "1",
            "icon": "Home",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "9505b1af-3127-4e44-a854-cd3a8804796a",
            "name": "2",
            "value": "2",
            "icon": "Home",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "42c2cf9a-6081-4e56-bf57-69b909d97c3b",
            "name": "3+",
            "value": "3+",
            "icon": "Home",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "08a6c904-eb65-4045-ad20-9e9abf233a3b",
        "feature_category_name": "Structure Amenities",
        "feature_category_code": "house_structure_amenities",
        "description": "Select structure amenities",
        "input_type": "multi_select",
        "feature_group_id": "e4218f16-bab1-47da-b60c-fb27ec7b3453",
        "feature_group_name": "Structure Features",
        "feature_group_sort_order": 10,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 60,
        "is_active": true,
        "options": [
          {
            "id": "82df949e-9a17-4d47-99e7-2caea524bac1",
            "name": "Modular Kitchen",
            "value": "modular_kitchen",
            "icon": "Utensils",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "c3cec35d-cfef-4096-a990-2208304ee79a",
            "name": "Spacious Hall",
            "value": "spacious_hall",
            "icon": "Home",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "89650464-7a91-48ff-80a6-3e916ef17563",
            "name": "Dining Area",
            "value": "dining_area",
            "icon": "Utensils",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "39624bce-771a-4b43-ac6a-a1044972c6b7",
            "name": "Utility Area",
            "value": "utility_area",
            "icon": "Warehouse",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "ee794539-5b67-4e79-8a87-c6995aacb9a5",
        "feature_category_name": "Furnishing",
        "feature_category_code": "house_furnishing",
        "description": "Furnishing status",
        "input_type": "single_select",
        "feature_group_id": "f4dab42b-b779-4ca4-a2f1-b1f7cf7794ce",
        "feature_group_name": "Interior Features",
        "feature_group_sort_order": 20,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "819233bd-1482-4965-a572-d40eb62ecfe0",
            "name": "Fully Furnished",
            "value": "fully_furnished",
            "icon": "Home",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "2b00275c-1d2c-4d92-82c9-41e034662e90",
            "name": "Semi Furnished",
            "value": "semi_furnished",
            "icon": "Home",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "abb87c7c-1f20-466c-82a1-9fd871904f21",
            "name": "Unfurnished",
            "value": "unfurnished",
            "icon": "Home",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "98e0536a-a17e-449a-8e95-7e3826f1bc36",
        "feature_category_name": "Interior Amenities",
        "feature_category_code": "house_interior_amenities",
        "description": "Select interior amenities",
        "input_type": "multi_select",
        "feature_group_id": "f4dab42b-b779-4ca4-a2f1-b1f7cf7794ce",
        "feature_group_name": "Interior Features",
        "feature_group_sort_order": 20,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "c680fad8-af1e-4031-83ce-5c282376b05e",
            "name": "Wardrobes",
            "value": "wardrobes",
            "icon": "BaggageClaim",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "315e2404-13dc-4f98-948a-ca0a64bd734c",
            "name": "False Ceiling",
            "value": "false_ceiling",
            "icon": "Lightbulb",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "22a7a4e7-94e3-464e-8c97-afd40955d70d",
            "name": "Lights & Fans",
            "value": "lights_fans",
            "icon": "Lightbulb",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "a29b947f-b9b9-415f-9e08-411ecfbe3ed3",
            "name": "Chimney",
            "value": "chimney",
            "icon": "Wind",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "4ec335c4-2c2e-4e7c-92d8-f6095b65c3af",
            "name": "Water Heater (Geyser)",
            "value": "water_heater",
            "icon": "Flame",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "fdf4d193-ecf7-4177-8eed-67f689acdea9",
        "feature_category_name": "Building Amenities",
        "feature_category_code": "house_building_amenities",
        "description": "Select building amenities",
        "input_type": "multi_select",
        "feature_group_id": "de34425f-f93c-4a98-a6d7-1cc06a9c345e",
        "feature_group_name": "Building Features",
        "feature_group_sort_order": 30,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "d6c9097c-a35b-417d-8160-dc6aa4dfa73b",
            "name": "Borewell Water",
            "value": "borewell_water",
            "icon": "Droplets",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "139b3319-05a4-4653-848c-3ec42aab999f",
            "name": "Corporation Water",
            "value": "corporation_water",
            "icon": "Droplets",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "7c4c1d97-ecbd-4c5f-ba76-dfdc844fb88c",
            "name": "3-Phase EB",
            "value": "three_phase_eb",
            "icon": "Zap",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "f2fe2290-3a1a-475e-a09a-7155688e58dc",
            "name": "UPS/Inverter",
            "value": "ups_inverter",
            "icon": "PlugZap",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "6e910e17-dee1-4953-9883-480231c1a637",
            "name": "Underground Drainage",
            "value": "underground_drainage",
            "icon": "ArrowDown",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "b313fd86-2378-494e-8a48-1d21da74b502",
            "name": "CCTV",
            "value": "cctv",
            "icon": "Camera",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "49d2fe86-6475-4fcf-9c30-dada167419ed",
            "name": "Lift",
            "value": "lift",
            "icon": "Elevator",
            "sort_order": 70,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "49d684af-5c57-4e32-bf2b-e06f62967462",
        "feature_category_name": "Safety Features",
        "feature_category_code": "house_safety_features",
        "description": "Select safety features",
        "input_type": "multi_select",
        "feature_group_id": "1cc7f1fa-c318-44c1-a3fe-b95aefff53f0",
        "feature_group_name": "Safety",
        "feature_group_sort_order": 40,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "7f7b6bbc-25e3-4d94-8260-12e935495d62",
            "name": "Gated Community",
            "value": "gated_community",
            "icon": "Shield",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "81d698d1-3076-44aa-8dfc-ecb5c7ea09a7",
            "name": "24/7 Security",
            "value": "security_24x7",
            "icon": "ShieldCheck",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "3d7f1b0a-a921-4021-8384-b274311d93e3",
            "name": "CCTV Surveillance",
            "value": "cctv_surveillance",
            "icon": "Camera",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "206f850d-3ae3-4c62-bb22-a94232cc08cc",
            "name": "Security Cabin",
            "value": "security_cabin",
            "icon": "Shield",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "7acff893-a2b4-4ba4-a2c0-398d949a1637",
        "feature_category_name": "Outdoor Amenities",
        "feature_category_code": "house_outdoor_amenities",
        "description": "Select outdoor amenities",
        "input_type": "multi_select",
        "feature_group_id": "6fc56df4-570f-4946-9416-ee142e5deb08",
        "feature_group_name": "Outdoor & Amenities",
        "feature_group_sort_order": 50,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "01b11cd0-b2dd-4d33-88c5-747adeea9fff",
            "name": "Garden",
            "value": "garden",
            "icon": "Flower",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "1d7e5ffb-07a3-42a4-9595-4c726a27f48f",
            "name": "Terrace",
            "value": "terrace",
            "icon": "Sun",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "6b5b50ca-81b9-4114-b297-9f4dc272d30c",
            "name": "Children Play Area",
            "value": "children_play_area",
            "icon": "Users",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "f7e0ab8f-1534-4a68-b934-be060541d6a5",
            "name": "Walking Track",
            "value": "walking_track",
            "icon": "Footprints",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "8958a037-a648-40c5-9342-5c3fd6ea18f1",
        "feature_category_name": "Layout Approvals",
        "feature_category_code": "layout_approvals",
        "description": "Select available approvals",
        "input_type": "multi_select",
        "feature_group_id": "54c3843c-5262-4105-9af5-03aaa51f0e68",
        "feature_group_name": "Approvals",
        "feature_group_sort_order": 110,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "7124d611-8557-4639-ac9b-d7c7a8b6b73f",
            "name": "DTCP Approved",
            "value": "dtcp_approved",
            "icon": "FileCheck",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "3df9721d-d178-4c08-b329-5e6b31ec157d",
            "name": "RERA Approved",
            "value": "rera_approved",
            "icon": "FileCheck",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "044751f9-ce85-4567-8c2c-da5f9c660ab6",
            "name": "Panchayat Approved",
            "value": "panchayat_approved",
            "icon": "FileCheck",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "d7c1580f-ca13-4474-869a-42d2c1ccf6af",
            "name": "Bank Loan Available",
            "value": "bank_loan_available",
            "icon": "CreditCard",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "e69e4433-8320-4826-9368-efebbb5f8dec",
        "feature_category_name": "Road Width",
        "feature_category_code": "plot_road_width",
        "description": "Road width in feet",
        "input_type": "numeric",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": []
      },
      {
        "feature_category_id": "0be62819-f1bd-4d99-9c0b-f7f79b346620",
        "feature_category_name": "Plot Facing",
        "feature_category_code": "plot_facing",
        "description": "Direction the plot faces",
        "input_type": "single_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "4a96ad97-f626-4a0f-9b6b-77334175d8ba",
            "name": "East",
            "value": "east",
            "icon": "Sun",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "89a553d9-fce4-4a3f-8fbc-33ff239ed27f",
            "name": "West",
            "value": "west",
            "icon": "Sun",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "f3cda025-db4a-4d27-b917-8d97f436ae17",
            "name": "North",
            "value": "north",
            "icon": "ArrowUp",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "35c382b2-bc54-45f9-a2f1-0c313c8e80a1",
            "name": "South",
            "value": "south",
            "icon": "ArrowDown",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "203551c5-a8e1-40b9-b85b-88becfe72df2",
            "name": "North-East",
            "value": "north_east",
            "icon": "Sun",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "683430f0-87dd-41c8-9674-90e11c5ff240",
            "name": "North-West",
            "value": "north_west",
            "icon": "Sun",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "17f42c46-8b13-4813-9594-7147fcf0b025",
            "name": "South-East",
            "value": "south_east",
            "icon": "Sun",
            "sort_order": 70,
            "is_active": true
          },
          {
            "id": "e6e7ce70-0942-4cfe-b4a5-3aeed53d9c3f",
            "name": "South-West",
            "value": "south_west",
            "icon": "Sun",
            "sort_order": 80,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "ae8fc0be-ddf5-4b57-a3d3-8b1bcb067dd2",
        "feature_category_name": "Road Type",
        "feature_category_code": "plot_road_type",
        "description": null,
        "input_type": "single_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": false,
        "sort_order": 25,
        "is_active": true,
        "options": [
          {
            "id": "987a691c-d2c6-4dec-bda2-bb7ed0cbffd4",
            "name": "Tar Road",
            "value": "TAR_ROAD",
            "icon": null,
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "4c757e1b-df72-4ebe-befd-250c17b69fea",
            "name": "Concrete Road",
            "value": "CONCRETE_ROAD",
            "icon": null,
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "7ce6b9e6-1339-4e40-9fd8-1ead5bdbf417",
            "name": "Blacktop Road",
            "value": "BLACKTOP_ROAD",
            "icon": null,
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "8035dbbf-18f9-4839-a7d1-dcce648efe2f",
            "name": "Gravel Road",
            "value": "GRAVEL_ROAD",
            "icon": null,
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "5f909b1c-bc47-4ec8-8f9e-dd47d1d32528",
            "name": "Mud Road",
            "value": "MUD_ROAD",
            "icon": null,
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "2873752c-e799-4f51-a527-430a68a88c63",
            "name": "Other",
            "value": "OTHER",
            "icon": null,
            "sort_order": 60,
            "is_active": true
          }
        ]
      }
    ]
  },
  "a60776b0-7cf3-4fee-bc28-b5f6bc7a0695": {
    "property_category_id": "a60776b0-7cf3-4fee-bc28-b5f6bc7a0695",
    "property_category_name": "Plot",
    "mappings": [
      {
        "feature_category_id": "0be62819-f1bd-4d99-9c0b-f7f79b346620",
        "feature_category_name": "Plot Facing",
        "feature_category_code": "plot_facing",
        "description": "Direction the plot faces",
        "input_type": "single_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "4a96ad97-f626-4a0f-9b6b-77334175d8ba",
            "name": "East",
            "value": "east",
            "icon": "Sun",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "89a553d9-fce4-4a3f-8fbc-33ff239ed27f",
            "name": "West",
            "value": "west",
            "icon": "Sun",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "f3cda025-db4a-4d27-b917-8d97f436ae17",
            "name": "North",
            "value": "north",
            "icon": "ArrowUp",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "35c382b2-bc54-45f9-a2f1-0c313c8e80a1",
            "name": "South",
            "value": "south",
            "icon": "ArrowDown",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "203551c5-a8e1-40b9-b85b-88becfe72df2",
            "name": "North-East",
            "value": "north_east",
            "icon": "Sun",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "683430f0-87dd-41c8-9674-90e11c5ff240",
            "name": "North-West",
            "value": "north_west",
            "icon": "Sun",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "17f42c46-8b13-4813-9594-7147fcf0b025",
            "name": "South-East",
            "value": "south_east",
            "icon": "Sun",
            "sort_order": 70,
            "is_active": true
          },
          {
            "id": "e6e7ce70-0942-4cfe-b4a5-3aeed53d9c3f",
            "name": "South-West",
            "value": "south_west",
            "icon": "Sun",
            "sort_order": 80,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "e69e4433-8320-4826-9368-efebbb5f8dec",
        "feature_category_name": "Road Width",
        "feature_category_code": "plot_road_width",
        "description": "Road width in feet",
        "input_type": "numeric",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": []
      },
      {
        "feature_category_id": "9d01f8bb-68eb-46b2-af51-2bc90a3728f0",
        "feature_category_name": "Corner Plot",
        "feature_category_code": "plot_corner",
        "description": "Is it a corner plot?",
        "input_type": "single_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "71c23ac7-ece0-41e8-8581-06bfbd74b4cf",
            "name": "Yes",
            "value": "yes",
            "icon": "Check",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "58b0fbaf-6d16-45f2-9812-84c075c37047",
            "name": "No",
            "value": "no",
            "icon": "X",
            "sort_order": 20,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "76c580a2-3ef1-41d4-b353-14a5fc2ff247",
        "feature_category_name": "Approvals & Documents",
        "feature_category_code": "plot_approvals",
        "description": "Select available approvals",
        "input_type": "multi_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 40,
        "is_active": true,
        "options": [
          {
            "id": "5784af89-efd8-47a4-bb7a-7658629a455a",
            "name": "DTCP Approved",
            "value": "dtcp_approved",
            "icon": "FileCheck",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "fc7a3904-718c-4492-ba1e-aac4790de00e",
            "name": "RERA Approved",
            "value": "rera_approved",
            "icon": "FileCheck",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "a6170897-9f84-4556-88fa-feb17d4bb142",
            "name": "Panchayat Approved",
            "value": "panchayat_approved",
            "icon": "FileCheck",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "0cff3203-1276-49ee-8ef3-9c43898948aa",
            "name": "Patta Available",
            "value": "patta_available",
            "icon": "FileText",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "1718516f-42ed-48f7-8804-ac5c11a85257",
            "name": "Compound Wall",
            "value": "compound_wall",
            "icon": "Shield",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "ed120d90-1517-4bbb-9f0c-d694ac4e1b0e",
        "feature_category_name": "Plot Utilities",
        "feature_category_code": "plot_utilities",
        "description": "Select available utilities",
        "input_type": "multi_select",
        "feature_group_id": "126b26c6-e968-49b8-83fd-d7f842bc2106",
        "feature_group_name": "Utilities",
        "feature_group_sort_order": 70,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "837ea646-5c7f-455e-995a-c33b97071f0a",
            "name": "EB Connection",
            "value": "eb_connection",
            "icon": "Zap",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "528222ac-b3b9-40e6-b2c8-d14d8c3cf17c",
            "name": "Borewell/Water Line",
            "value": "borewell_waterline",
            "icon": "Droplets",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "e29468aa-220d-4180-8687-edc10dbfd9c2",
            "name": "Street Lights",
            "value": "street_lights",
            "icon": "Lightbulb",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "8c648658-5c8f-4ce9-b774-0978742452ff",
            "name": "Drainage Facility",
            "value": "drainage_facility",
            "icon": "ArrowDown",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "f9c36fcf-3171-4ba6-adab-4c1e512def21",
            "name": "Individual Trees",
            "value": "individual_trees",
            "icon": "Trees",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "a528c75d-d264-4d53-81d8-e777e536fdb8",
        "feature_category_name": "Nearby Landmarks",
        "feature_category_code": "plot_landmarks",
        "description": "Select nearby landmarks",
        "input_type": "multi_select",
        "feature_group_id": "03918a7c-0430-4d61-a156-58bf6ef48dd6",
        "feature_group_name": "Nearby Landmarks",
        "feature_group_sort_order": 80,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "7890845c-5635-496e-ac38-ee8b359b3c2f",
            "name": "Schools Nearby",
            "value": "schools_nearby",
            "icon": "School",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "fc89eb75-3a7c-41c6-897a-c7ac746ad68f",
            "name": "Hospitals Nearby",
            "value": "hospitals_nearby",
            "icon": "Building",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "86a811b6-59df-4623-b938-45ec5744bc83",
            "name": "Bus Stop Nearby",
            "value": "bus_stop_nearby",
            "icon": "Bus",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "e444026d-626e-47bd-a11b-65591a596f51",
            "name": "Market/Shops Nearby",
            "value": "market_nearby",
            "icon": "Store",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "11c88cde-6e87-4206-a3a3-7d7bada6ca22",
        "feature_category_name": "Additional Comments",
        "feature_category_code": "plot_comments",
        "description": "Gold coin, Patta Free, Registration Free, etc.",
        "input_type": "text",
        "feature_group_id": "afeef9e4-8094-46eb-916b-504efdacb22c",
        "feature_group_name": "Additional Information",
        "feature_group_sort_order": 90,
        "is_mandatory": false,
        "is_filterable": false,
        "sort_order": 10,
        "is_active": true,
        "options": []
      }
    ]
  },
  "13a8986c-068d-4952-aa0a-29c9c746aa2c": {
    "property_category_id": "13a8986c-068d-4952-aa0a-29c9c746aa2c",
    "property_category_name": "Layout",
    "mappings": [
      {
        "feature_category_id": "0be62819-f1bd-4d99-9c0b-f7f79b346620",
        "feature_category_name": "Plot Facing",
        "feature_category_code": "plot_facing",
        "description": "Direction the plot faces",
        "input_type": "single_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "4a96ad97-f626-4a0f-9b6b-77334175d8ba",
            "name": "East",
            "value": "east",
            "icon": "Sun",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "89a553d9-fce4-4a3f-8fbc-33ff239ed27f",
            "name": "West",
            "value": "west",
            "icon": "Sun",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "f3cda025-db4a-4d27-b917-8d97f436ae17",
            "name": "North",
            "value": "north",
            "icon": "ArrowUp",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "35c382b2-bc54-45f9-a2f1-0c313c8e80a1",
            "name": "South",
            "value": "south",
            "icon": "ArrowDown",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "203551c5-a8e1-40b9-b85b-88becfe72df2",
            "name": "North-East",
            "value": "north_east",
            "icon": "Sun",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "683430f0-87dd-41c8-9674-90e11c5ff240",
            "name": "North-West",
            "value": "north_west",
            "icon": "Sun",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "17f42c46-8b13-4813-9594-7147fcf0b025",
            "name": "South-East",
            "value": "south_east",
            "icon": "Sun",
            "sort_order": 70,
            "is_active": true
          },
          {
            "id": "e6e7ce70-0942-4cfe-b4a5-3aeed53d9c3f",
            "name": "South-West",
            "value": "south_west",
            "icon": "Sun",
            "sort_order": 80,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "e69e4433-8320-4826-9368-efebbb5f8dec",
        "feature_category_name": "Road Width",
        "feature_category_code": "plot_road_width",
        "description": "Road width in feet",
        "input_type": "numeric",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": []
      },
      {
        "feature_category_id": "9d01f8bb-68eb-46b2-af51-2bc90a3728f0",
        "feature_category_name": "Corner Plot",
        "feature_category_code": "plot_corner",
        "description": "Is it a corner plot?",
        "input_type": "single_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "71c23ac7-ece0-41e8-8581-06bfbd74b4cf",
            "name": "Yes",
            "value": "yes",
            "icon": "Check",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "58b0fbaf-6d16-45f2-9812-84c075c37047",
            "name": "No",
            "value": "no",
            "icon": "X",
            "sort_order": 20,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "76c580a2-3ef1-41d4-b353-14a5fc2ff247",
        "feature_category_name": "Approvals & Documents",
        "feature_category_code": "plot_approvals",
        "description": "Select available approvals",
        "input_type": "multi_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 40,
        "is_active": true,
        "options": [
          {
            "id": "5784af89-efd8-47a4-bb7a-7658629a455a",
            "name": "DTCP Approved",
            "value": "dtcp_approved",
            "icon": "FileCheck",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "fc7a3904-718c-4492-ba1e-aac4790de00e",
            "name": "RERA Approved",
            "value": "rera_approved",
            "icon": "FileCheck",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "a6170897-9f84-4556-88fa-feb17d4bb142",
            "name": "Panchayat Approved",
            "value": "panchayat_approved",
            "icon": "FileCheck",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "0cff3203-1276-49ee-8ef3-9c43898948aa",
            "name": "Patta Available",
            "value": "patta_available",
            "icon": "FileText",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "1718516f-42ed-48f7-8804-ac5c11a85257",
            "name": "Compound Wall",
            "value": "compound_wall",
            "icon": "Shield",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "ed120d90-1517-4bbb-9f0c-d694ac4e1b0e",
        "feature_category_name": "Plot Utilities",
        "feature_category_code": "plot_utilities",
        "description": "Select available utilities",
        "input_type": "multi_select",
        "feature_group_id": "126b26c6-e968-49b8-83fd-d7f842bc2106",
        "feature_group_name": "Utilities",
        "feature_group_sort_order": 70,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "837ea646-5c7f-455e-995a-c33b97071f0a",
            "name": "EB Connection",
            "value": "eb_connection",
            "icon": "Zap",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "528222ac-b3b9-40e6-b2c8-d14d8c3cf17c",
            "name": "Borewell/Water Line",
            "value": "borewell_waterline",
            "icon": "Droplets",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "e29468aa-220d-4180-8687-edc10dbfd9c2",
            "name": "Street Lights",
            "value": "street_lights",
            "icon": "Lightbulb",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "8c648658-5c8f-4ce9-b774-0978742452ff",
            "name": "Drainage Facility",
            "value": "drainage_facility",
            "icon": "ArrowDown",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "f9c36fcf-3171-4ba6-adab-4c1e512def21",
            "name": "Individual Trees",
            "value": "individual_trees",
            "icon": "Trees",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "a528c75d-d264-4d53-81d8-e777e536fdb8",
        "feature_category_name": "Nearby Landmarks",
        "feature_category_code": "plot_landmarks",
        "description": "Select nearby landmarks",
        "input_type": "multi_select",
        "feature_group_id": "03918a7c-0430-4d61-a156-58bf6ef48dd6",
        "feature_group_name": "Nearby Landmarks",
        "feature_group_sort_order": 80,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "7890845c-5635-496e-ac38-ee8b359b3c2f",
            "name": "Schools Nearby",
            "value": "schools_nearby",
            "icon": "School",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "fc89eb75-3a7c-41c6-897a-c7ac746ad68f",
            "name": "Hospitals Nearby",
            "value": "hospitals_nearby",
            "icon": "Building",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "86a811b6-59df-4623-b938-45ec5744bc83",
            "name": "Bus Stop Nearby",
            "value": "bus_stop_nearby",
            "icon": "Bus",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "e444026d-626e-47bd-a11b-65591a596f51",
            "name": "Market/Shops Nearby",
            "value": "market_nearby",
            "icon": "Store",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "3e1d9ded-52ba-45f1-8102-e191db6b4b9a",
        "feature_category_name": "Layout Infrastructure",
        "feature_category_code": "layout_infrastructure",
        "description": "Select infrastructure features",
        "input_type": "multi_select",
        "feature_group_id": "0b6b422f-ceb0-4742-aa78-b6a82c7a521d",
        "feature_group_name": "Layout Features",
        "feature_group_sort_order": 100,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "2fd43f10-80f0-496f-a436-0caecba609f1",
            "name": "Gated Community",
            "value": "gated_community",
            "icon": "Shield",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "0deab64d-e32a-4362-88f6-1c83268d7b6c",
            "name": "Security Cabin",
            "value": "security_cabin",
            "icon": "Shield",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "b0232836-1e0a-47ad-bafe-d01139968958",
            "name": "24/7 Security",
            "value": "security_24x7",
            "icon": "ShieldCheck",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "53ddfd19-ca63-40a6-91c9-e18d49841581",
            "name": "Entrance Arch",
            "value": "entrance_arch",
            "icon": "Landmark",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "c00a4952-3346-40e1-8022-c2d4575d7e27",
            "name": "Compound Wall",
            "value": "compound_wall",
            "icon": "Shield",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "c72c9c40-8c09-4d84-9158-307824a0b802",
            "name": "Blacktop/Tar Roads",
            "value": "blacktop_roads",
            "icon": "Car",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "71d4f7d6-de85-442d-8175-8c2733169ddd",
            "name": "Street Lights",
            "value": "street_lights",
            "icon": "Lightbulb",
            "sort_order": 70,
            "is_active": true
          },
          {
            "id": "68df741f-8822-4205-83c9-b9757450bad7",
            "name": "Underground EB Cable",
            "value": "underground_eb",
            "icon": "PlugZap",
            "sort_order": 80,
            "is_active": true
          },
          {
            "id": "e2f32558-8596-4a6a-9279-b47b63a506bb",
            "name": "Underground Drainage",
            "value": "underground_drainage",
            "icon": "ArrowDown",
            "sort_order": 90,
            "is_active": true
          },
          {
            "id": "5d3286d3-d142-4cdb-9e43-13d0df0f323d",
            "name": "Drinking Water Lines",
            "value": "drinking_water",
            "icon": "Droplets",
            "sort_order": 100,
            "is_active": true
          },
          {
            "id": "c8fe1ab8-4054-4b7e-a76e-5c8d707aebc7",
            "name": "Avenue Trees",
            "value": "avenue_trees",
            "icon": "Trees",
            "sort_order": 110,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "c85a5b73-9020-4e22-a1fd-2d42f25b8905",
        "feature_category_name": "Layout Amenities",
        "feature_category_code": "layout_amenities",
        "description": "Select layout amenities",
        "input_type": "multi_select",
        "feature_group_id": "0b6b422f-ceb0-4742-aa78-b6a82c7a521d",
        "feature_group_name": "Layout Features",
        "feature_group_sort_order": 100,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "62e352e8-a31d-43db-8d20-c2de5b3f8cab",
            "name": "Children Play Area",
            "value": "children_play_area",
            "icon": "Users",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "013b519f-386b-4e92-ad99-b68072d6793b",
            "name": "Park",
            "value": "park",
            "icon": "Trees",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "5e6e8a26-c7d0-4254-a0b1-cfbbdf46fb4a",
            "name": "Walking Track",
            "value": "walking_track",
            "icon": "Footprints",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "8958a037-a648-40c5-9342-5c3fd6ea18f1",
        "feature_category_name": "Layout Approvals",
        "feature_category_code": "layout_approvals",
        "description": "Select available approvals",
        "input_type": "multi_select",
        "feature_group_id": "54c3843c-5262-4105-9af5-03aaa51f0e68",
        "feature_group_name": "Approvals",
        "feature_group_sort_order": 110,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "7124d611-8557-4639-ac9b-d7c7a8b6b73f",
            "name": "DTCP Approved",
            "value": "dtcp_approved",
            "icon": "FileCheck",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "3df9721d-d178-4c08-b329-5e6b31ec157d",
            "name": "RERA Approved",
            "value": "rera_approved",
            "icon": "FileCheck",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "044751f9-ce85-4567-8c2c-da5f9c660ab6",
            "name": "Panchayat Approved",
            "value": "panchayat_approved",
            "icon": "FileCheck",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "d7c1580f-ca13-4474-869a-42d2c1ccf6af",
            "name": "Bank Loan Available",
            "value": "bank_loan_available",
            "icon": "CreditCard",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "a77ec5b6-147b-4f2c-b612-ed65c9966a74",
        "feature_category_name": "Additional Comments",
        "feature_category_code": "layout_comments",
        "description": "Gold coin, Patta Free, Registration Free, etc.",
        "input_type": "text",
        "feature_group_id": "371c34b1-1819-48ac-a66b-b4bab6b1cc9a",
        "feature_group_name": "Additional Details",
        "feature_group_sort_order": 120,
        "is_mandatory": false,
        "is_filterable": false,
        "sort_order": 10,
        "is_active": true,
        "options": []
      }
    ]
  },
  "6366ebcb-5446-4e6a-a3d2-c4541c8e8882": {
    "property_category_id": "6366ebcb-5446-4e6a-a3d2-c4541c8e8882",
    "property_category_name": "Agri Land",
    "mappings": [
      {
        "feature_category_id": "9b278289-4360-4e0b-a0b3-ff452fb79dad",
        "feature_category_name": "Soil Type",
        "feature_category_code": "agri_soil_type",
        "description": "Type of soil",
        "input_type": "single_select",
        "feature_group_id": "1232bc65-4d4c-493d-877e-7da3814cc09c",
        "feature_group_name": "Soil & Cultivation",
        "feature_group_sort_order": 130,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "a38a45b7-6432-4580-95be-f2c3db7a25bd",
            "name": "Red Soil",
            "value": "red_soil",
            "icon": "Mountain",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "6c6e3c78-5cd9-40c1-a6b8-8a1b1982498a",
            "name": "Clay Soil",
            "value": "clay_soil",
            "icon": "Mountain",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "d384aca0-5f11-497d-9b87-f9a28951d548",
            "name": "Loamy Soil",
            "value": "loamy_soil",
            "icon": "Mountain",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "772fcb9e-e286-42a5-a52f-c454ebe80fde",
            "name": "Black Soil",
            "value": "black_soil",
            "icon": "Mountain",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "6e06b9e1-a22d-4013-a6f4-0c3487eaa9f0",
            "name": "Sandy Soil",
            "value": "sandy_soil",
            "icon": "Mountain",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "768ff34e-1873-4511-b147-bf5cd8a098b0",
        "feature_category_name": "Cultivation Status",
        "feature_category_code": "agri_cultivation_status",
        "description": "Current cultivation status",
        "input_type": "multi_select",
        "feature_group_id": "1232bc65-4d4c-493d-877e-7da3814cc09c",
        "feature_group_name": "Soil & Cultivation",
        "feature_group_sort_order": 130,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "6ba7ec9f-4e52-48ec-b187-033592dc6432",
            "name": "Currently Under Cultivation",
            "value": "under_cultivation",
            "icon": "Leaf",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "af574f7e-63e2-483e-bb06-a7ecf8819fc9",
            "name": "Organic Farming Potential",
            "value": "organic_farming",
            "icon": "Sprout",
            "sort_order": 20,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "85bc45c5-e4a0-409f-8599-eb6f93b000ee",
        "feature_category_name": "Suitable For",
        "feature_category_code": "agri_suitable_crops",
        "description": "Suitable crops",
        "input_type": "multi_select",
        "feature_group_id": "1232bc65-4d4c-493d-877e-7da3814cc09c",
        "feature_group_name": "Soil & Cultivation",
        "feature_group_sort_order": 130,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "7ade0c4c-b3c8-418d-8748-4e1f6eb4e424",
            "name": "Paddy",
            "value": "paddy",
            "icon": "Leaf",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "58fb24fc-d4b5-4280-a3d2-2d27ee31107f",
            "name": "Coconut",
            "value": "coconut",
            "icon": "PalmTree",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "c8c2ddf0-6e44-478c-a53a-4bc91211f755",
            "name": "Sugarcane",
            "value": "sugarcane",
            "icon": "Leaf",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "23d545e6-8089-4b89-86dc-8f20e1b35a2e",
            "name": "Banana",
            "value": "banana",
            "icon": "Leaf",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "519155d9-21b1-4a5d-8806-dbff5da08ed2",
            "name": "Vegetables",
            "value": "vegetables",
            "icon": "Leaf",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "ff22b4ca-52f2-4e82-998a-65bcdf5971ce",
            "name": "Cotton",
            "value": "cotton",
            "icon": "Flower",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "9b35f12d-313e-479c-a76d-ab2b9f33cc07",
            "name": "Groundnut",
            "value": "groundnut",
            "icon": "Leaf",
            "sort_order": 70,
            "is_active": true
          },
          {
            "id": "860ea236-5c1b-47ee-92dc-945f3b9c93c5",
            "name": "Mango",
            "value": "mango",
            "icon": "Trees",
            "sort_order": 80,
            "is_active": true
          },
          {
            "id": "54b60643-76a6-452c-9a0e-5903cfec1e1d",
            "name": "Turmeric",
            "value": "turmeric",
            "icon": "Leaf",
            "sort_order": 90,
            "is_active": true
          },
          {
            "id": "9fd31169-a263-47fc-8a95-92a2a5a83338",
            "name": "Cashew",
            "value": "cashew",
            "icon": "Trees",
            "sort_order": 100,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "81bce1ce-6c8f-48b9-9289-3cec8330359e",
        "feature_category_name": "Number of Borewells",
        "feature_category_code": "agri_num_borewells",
        "description": "Count of borewells",
        "input_type": "numeric",
        "feature_group_id": "ef3ada40-5717-4af7-8d81-1559f30c6c13",
        "feature_group_name": "Water & Irrigation",
        "feature_group_sort_order": 140,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": []
      },
      {
        "feature_category_id": "f6260b6d-37da-4e4b-8731-53df0e02f8fb",
        "feature_category_name": "Water Features",
        "feature_category_code": "agri_water_features",
        "description": "Water and irrigation features",
        "input_type": "multi_select",
        "feature_group_id": "ef3ada40-5717-4af7-8d81-1559f30c6c13",
        "feature_group_name": "Water & Irrigation",
        "feature_group_sort_order": 140,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "fed2e432-7157-4024-9246-ccf58dc985c9",
            "name": "Borewell",
            "value": "borewell",
            "icon": "Droplets",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "6d69d2c6-2455-4c7d-8e0f-1c1969154aca",
            "name": "Motor Installed",
            "value": "motor_installed",
            "icon": "Zap",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "da94a5ac-5bc9-4a32-8e92-8db26e498ea7",
            "name": "Drip Irrigation",
            "value": "drip_irrigation",
            "icon": "Droplets",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "9f0f15a5-f5e5-484a-8887-234c3e2005ba",
        "feature_category_name": "Water Source",
        "feature_category_code": "agri_water_source",
        "description": "Available water sources",
        "input_type": "multi_select",
        "feature_group_id": "ef3ada40-5717-4af7-8d81-1559f30c6c13",
        "feature_group_name": "Water & Irrigation",
        "feature_group_sort_order": 140,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "8b655846-5cb3-4e27-bdf7-0e78aaa7112f",
            "name": "River",
            "value": "river",
            "icon": "Droplets",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "a4f9914d-8e59-47a9-8f84-318a388b95b7",
            "name": "Canal",
            "value": "canal",
            "icon": "Droplets",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "d3214c0e-a956-45a7-ac89-056b32a238e6",
            "name": "Well",
            "value": "well",
            "icon": "Droplets",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "d08a0b8f-3a24-4265-abae-20b6fb96fb8b",
            "name": "Pond",
            "value": "pond",
            "icon": "Droplets",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "3be89a17-5b86-45fb-8f72-066ecc126bf3",
            "name": "Rain Water",
            "value": "rain_water",
            "icon": "CloudRain",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "56e79914-ac3b-42b8-b2c7-971aee370ace",
        "feature_category_name": "Fencing",
        "feature_category_code": "agri_fencing",
        "description": "Fencing status",
        "input_type": "single_select",
        "feature_group_id": "ffefb704-a16f-45b2-825b-41c348441bdd",
        "feature_group_name": "Land Features",
        "feature_group_sort_order": 150,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "67945246-0b33-4f51-9acf-6340fd49edf4",
            "name": "Full Fencing",
            "value": "full_fencing",
            "icon": "Shield",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "b88f7d08-ec37-4ec6-b9bc-96fe49fe103a",
            "name": "Partial Fencing",
            "value": "partial_fencing",
            "icon": "Shield",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "7f3584c4-d550-4c02-9d20-e5fff057f872",
            "name": "No Fencing",
            "value": "no_fencing",
            "icon": "X",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "398ed829-4f8f-485f-85b0-36bdfe8bbfe2",
        "feature_category_name": "Road Access",
        "feature_category_code": "agri_road_access",
        "description": "Type of road access",
        "input_type": "single_select",
        "feature_group_id": "ffefb704-a16f-45b2-825b-41c348441bdd",
        "feature_group_name": "Land Features",
        "feature_group_sort_order": 150,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "132cdf05-7e98-4d11-abf2-b1fbe851a0a4",
            "name": "Tar Road",
            "value": "tar_road",
            "icon": "Car",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "52c2f5c4-f313-4bc9-b995-f49040b3be99",
            "name": "Concrete Road",
            "value": "concrete_road",
            "icon": "Car",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "ac3b19c7-34e6-4265-8ac9-d6b8285e2e09",
            "name": "Mud Road",
            "value": "mud_road",
            "icon": "Car",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "c7fcbccb-a200-43f3-bebf-46c6ba98944c",
            "name": "No Road",
            "value": "no_road",
            "icon": "X",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "4e042fbe-3d8d-4707-b1e3-3f9727a54109",
        "feature_category_name": "EB Service",
        "feature_category_code": "agri_eb_service",
        "description": "Electricity service type",
        "input_type": "single_select",
        "feature_group_id": "ffefb704-a16f-45b2-825b-41c348441bdd",
        "feature_group_name": "Land Features",
        "feature_group_sort_order": 150,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "9755f421-4770-450e-93da-3f1f13c41bb6",
            "name": "Agriculture EB",
            "value": "agriculture_eb",
            "icon": "Zap",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "4a6c13fe-375a-444d-bbf5-3f90e7c06ba3",
            "name": "Domestic EB",
            "value": "domestic_eb",
            "icon": "Zap",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "8569ae5d-1eff-46e4-b705-2cd6b9ee0c61",
            "name": "Both",
            "value": "both_eb",
            "icon": "Zap",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "f7f08404-547e-4e6d-8a80-dfbbf2385354",
            "name": "No EB",
            "value": "no_eb",
            "icon": "X",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "1fc3e418-0cc0-40f7-96a7-1e95bf2e5f07",
        "feature_category_name": "Land Characteristics",
        "feature_category_code": "agri_land_chars",
        "description": "Land characteristics",
        "input_type": "multi_select",
        "feature_group_id": "ffefb704-a16f-45b2-825b-41c348441bdd",
        "feature_group_name": "Land Features",
        "feature_group_sort_order": 150,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 40,
        "is_active": true,
        "options": [
          {
            "id": "e0fb9bfb-8496-4191-a5dd-155f85521a7f",
            "name": "Levelled Land",
            "value": "levelled_land",
            "icon": "Mountain",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "05e29f29-a54e-4d7f-9c96-e47c0015ba46",
            "name": "Farm House",
            "value": "farm_house",
            "icon": "Home",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "eb902e4c-1102-455f-b0d6-97052abab40c",
            "name": "Empty Land",
            "value": "empty_land",
            "icon": "MapPin",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "71cc58b0-03db-402c-a0c7-c95661ad89ab",
        "feature_category_name": "Documents",
        "feature_category_code": "agri_documents",
        "description": "Available documents",
        "input_type": "multi_select",
        "feature_group_id": "db368926-53c2-4ce7-a59a-357bbdc716a6",
        "feature_group_name": "Documents",
        "feature_group_sort_order": 160,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "98fec2a9-92fd-4ce6-9d25-cb7ebafbc343",
            "name": "Patta/Chitta Available",
            "value": "patta_chitta",
            "icon": "FileText",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "935579dd-a0e0-41e6-a61d-9c2e8689835e",
            "name": "Free Hold Land",
            "value": "freehold_land",
            "icon": "FileCheck",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "8ffbdf8d-48be-47bd-92dc-fa525e34dee9",
            "name": "No Legal Issues",
            "value": "no_legal_issues",
            "icon": "ShieldCheck",
            "sort_order": 30,
            "is_active": true
          }
        ]
      }
    ]
  },
  "bac0760a-c1c0-4c41-a70d-a079dd1661b5": {
    "property_category_id": "bac0760a-c1c0-4c41-a70d-a079dd1661b5",
    "property_category_name": "Farm Land",
    "mappings": [
      {
        "feature_category_id": "9b278289-4360-4e0b-a0b3-ff452fb79dad",
        "feature_category_name": "Soil Type",
        "feature_category_code": "agri_soil_type",
        "description": "Type of soil",
        "input_type": "single_select",
        "feature_group_id": "1232bc65-4d4c-493d-877e-7da3814cc09c",
        "feature_group_name": "Soil & Cultivation",
        "feature_group_sort_order": 130,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "a38a45b7-6432-4580-95be-f2c3db7a25bd",
            "name": "Red Soil",
            "value": "red_soil",
            "icon": "Mountain",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "6c6e3c78-5cd9-40c1-a6b8-8a1b1982498a",
            "name": "Clay Soil",
            "value": "clay_soil",
            "icon": "Mountain",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "d384aca0-5f11-497d-9b87-f9a28951d548",
            "name": "Loamy Soil",
            "value": "loamy_soil",
            "icon": "Mountain",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "772fcb9e-e286-42a5-a52f-c454ebe80fde",
            "name": "Black Soil",
            "value": "black_soil",
            "icon": "Mountain",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "6e06b9e1-a22d-4013-a6f4-0c3487eaa9f0",
            "name": "Sandy Soil",
            "value": "sandy_soil",
            "icon": "Mountain",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "768ff34e-1873-4511-b147-bf5cd8a098b0",
        "feature_category_name": "Cultivation Status",
        "feature_category_code": "agri_cultivation_status",
        "description": "Current cultivation status",
        "input_type": "multi_select",
        "feature_group_id": "1232bc65-4d4c-493d-877e-7da3814cc09c",
        "feature_group_name": "Soil & Cultivation",
        "feature_group_sort_order": 130,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "6ba7ec9f-4e52-48ec-b187-033592dc6432",
            "name": "Currently Under Cultivation",
            "value": "under_cultivation",
            "icon": "Leaf",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "af574f7e-63e2-483e-bb06-a7ecf8819fc9",
            "name": "Organic Farming Potential",
            "value": "organic_farming",
            "icon": "Sprout",
            "sort_order": 20,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "85bc45c5-e4a0-409f-8599-eb6f93b000ee",
        "feature_category_name": "Suitable For",
        "feature_category_code": "agri_suitable_crops",
        "description": "Suitable crops",
        "input_type": "multi_select",
        "feature_group_id": "1232bc65-4d4c-493d-877e-7da3814cc09c",
        "feature_group_name": "Soil & Cultivation",
        "feature_group_sort_order": 130,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "7ade0c4c-b3c8-418d-8748-4e1f6eb4e424",
            "name": "Paddy",
            "value": "paddy",
            "icon": "Leaf",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "58fb24fc-d4b5-4280-a3d2-2d27ee31107f",
            "name": "Coconut",
            "value": "coconut",
            "icon": "PalmTree",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "c8c2ddf0-6e44-478c-a53a-4bc91211f755",
            "name": "Sugarcane",
            "value": "sugarcane",
            "icon": "Leaf",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "23d545e6-8089-4b89-86dc-8f20e1b35a2e",
            "name": "Banana",
            "value": "banana",
            "icon": "Leaf",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "519155d9-21b1-4a5d-8806-dbff5da08ed2",
            "name": "Vegetables",
            "value": "vegetables",
            "icon": "Leaf",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "ff22b4ca-52f2-4e82-998a-65bcdf5971ce",
            "name": "Cotton",
            "value": "cotton",
            "icon": "Flower",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "9b35f12d-313e-479c-a76d-ab2b9f33cc07",
            "name": "Groundnut",
            "value": "groundnut",
            "icon": "Leaf",
            "sort_order": 70,
            "is_active": true
          },
          {
            "id": "860ea236-5c1b-47ee-92dc-945f3b9c93c5",
            "name": "Mango",
            "value": "mango",
            "icon": "Trees",
            "sort_order": 80,
            "is_active": true
          },
          {
            "id": "54b60643-76a6-452c-9a0e-5903cfec1e1d",
            "name": "Turmeric",
            "value": "turmeric",
            "icon": "Leaf",
            "sort_order": 90,
            "is_active": true
          },
          {
            "id": "9fd31169-a263-47fc-8a95-92a2a5a83338",
            "name": "Cashew",
            "value": "cashew",
            "icon": "Trees",
            "sort_order": 100,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "81bce1ce-6c8f-48b9-9289-3cec8330359e",
        "feature_category_name": "Number of Borewells",
        "feature_category_code": "agri_num_borewells",
        "description": "Count of borewells",
        "input_type": "numeric",
        "feature_group_id": "ef3ada40-5717-4af7-8d81-1559f30c6c13",
        "feature_group_name": "Water & Irrigation",
        "feature_group_sort_order": 140,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": []
      },
      {
        "feature_category_id": "f6260b6d-37da-4e4b-8731-53df0e02f8fb",
        "feature_category_name": "Water Features",
        "feature_category_code": "agri_water_features",
        "description": "Water and irrigation features",
        "input_type": "multi_select",
        "feature_group_id": "ef3ada40-5717-4af7-8d81-1559f30c6c13",
        "feature_group_name": "Water & Irrigation",
        "feature_group_sort_order": 140,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "fed2e432-7157-4024-9246-ccf58dc985c9",
            "name": "Borewell",
            "value": "borewell",
            "icon": "Droplets",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "6d69d2c6-2455-4c7d-8e0f-1c1969154aca",
            "name": "Motor Installed",
            "value": "motor_installed",
            "icon": "Zap",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "da94a5ac-5bc9-4a32-8e92-8db26e498ea7",
            "name": "Drip Irrigation",
            "value": "drip_irrigation",
            "icon": "Droplets",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "9f0f15a5-f5e5-484a-8887-234c3e2005ba",
        "feature_category_name": "Water Source",
        "feature_category_code": "agri_water_source",
        "description": "Available water sources",
        "input_type": "multi_select",
        "feature_group_id": "ef3ada40-5717-4af7-8d81-1559f30c6c13",
        "feature_group_name": "Water & Irrigation",
        "feature_group_sort_order": 140,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "8b655846-5cb3-4e27-bdf7-0e78aaa7112f",
            "name": "River",
            "value": "river",
            "icon": "Droplets",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "a4f9914d-8e59-47a9-8f84-318a388b95b7",
            "name": "Canal",
            "value": "canal",
            "icon": "Droplets",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "d3214c0e-a956-45a7-ac89-056b32a238e6",
            "name": "Well",
            "value": "well",
            "icon": "Droplets",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "d08a0b8f-3a24-4265-abae-20b6fb96fb8b",
            "name": "Pond",
            "value": "pond",
            "icon": "Droplets",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "3be89a17-5b86-45fb-8f72-066ecc126bf3",
            "name": "Rain Water",
            "value": "rain_water",
            "icon": "CloudRain",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "56e79914-ac3b-42b8-b2c7-971aee370ace",
        "feature_category_name": "Fencing",
        "feature_category_code": "agri_fencing",
        "description": "Fencing status",
        "input_type": "single_select",
        "feature_group_id": "ffefb704-a16f-45b2-825b-41c348441bdd",
        "feature_group_name": "Land Features",
        "feature_group_sort_order": 150,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "67945246-0b33-4f51-9acf-6340fd49edf4",
            "name": "Full Fencing",
            "value": "full_fencing",
            "icon": "Shield",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "b88f7d08-ec37-4ec6-b9bc-96fe49fe103a",
            "name": "Partial Fencing",
            "value": "partial_fencing",
            "icon": "Shield",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "7f3584c4-d550-4c02-9d20-e5fff057f872",
            "name": "No Fencing",
            "value": "no_fencing",
            "icon": "X",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "398ed829-4f8f-485f-85b0-36bdfe8bbfe2",
        "feature_category_name": "Road Access",
        "feature_category_code": "agri_road_access",
        "description": "Type of road access",
        "input_type": "single_select",
        "feature_group_id": "ffefb704-a16f-45b2-825b-41c348441bdd",
        "feature_group_name": "Land Features",
        "feature_group_sort_order": 150,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "132cdf05-7e98-4d11-abf2-b1fbe851a0a4",
            "name": "Tar Road",
            "value": "tar_road",
            "icon": "Car",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "52c2f5c4-f313-4bc9-b995-f49040b3be99",
            "name": "Concrete Road",
            "value": "concrete_road",
            "icon": "Car",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "ac3b19c7-34e6-4265-8ac9-d6b8285e2e09",
            "name": "Mud Road",
            "value": "mud_road",
            "icon": "Car",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "c7fcbccb-a200-43f3-bebf-46c6ba98944c",
            "name": "No Road",
            "value": "no_road",
            "icon": "X",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "4e042fbe-3d8d-4707-b1e3-3f9727a54109",
        "feature_category_name": "EB Service",
        "feature_category_code": "agri_eb_service",
        "description": "Electricity service type",
        "input_type": "single_select",
        "feature_group_id": "ffefb704-a16f-45b2-825b-41c348441bdd",
        "feature_group_name": "Land Features",
        "feature_group_sort_order": 150,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "9755f421-4770-450e-93da-3f1f13c41bb6",
            "name": "Agriculture EB",
            "value": "agriculture_eb",
            "icon": "Zap",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "4a6c13fe-375a-444d-bbf5-3f90e7c06ba3",
            "name": "Domestic EB",
            "value": "domestic_eb",
            "icon": "Zap",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "8569ae5d-1eff-46e4-b705-2cd6b9ee0c61",
            "name": "Both",
            "value": "both_eb",
            "icon": "Zap",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "f7f08404-547e-4e6d-8a80-dfbbf2385354",
            "name": "No EB",
            "value": "no_eb",
            "icon": "X",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "1fc3e418-0cc0-40f7-96a7-1e95bf2e5f07",
        "feature_category_name": "Land Characteristics",
        "feature_category_code": "agri_land_chars",
        "description": "Land characteristics",
        "input_type": "multi_select",
        "feature_group_id": "ffefb704-a16f-45b2-825b-41c348441bdd",
        "feature_group_name": "Land Features",
        "feature_group_sort_order": 150,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 40,
        "is_active": true,
        "options": [
          {
            "id": "e0fb9bfb-8496-4191-a5dd-155f85521a7f",
            "name": "Levelled Land",
            "value": "levelled_land",
            "icon": "Mountain",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "05e29f29-a54e-4d7f-9c96-e47c0015ba46",
            "name": "Farm House",
            "value": "farm_house",
            "icon": "Home",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "eb902e4c-1102-455f-b0d6-97052abab40c",
            "name": "Empty Land",
            "value": "empty_land",
            "icon": "MapPin",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "71cc58b0-03db-402c-a0c7-c95661ad89ab",
        "feature_category_name": "Documents",
        "feature_category_code": "agri_documents",
        "description": "Available documents",
        "input_type": "multi_select",
        "feature_group_id": "db368926-53c2-4ce7-a59a-357bbdc716a6",
        "feature_group_name": "Documents",
        "feature_group_sort_order": 160,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "98fec2a9-92fd-4ce6-9d25-cb7ebafbc343",
            "name": "Patta/Chitta Available",
            "value": "patta_chitta",
            "icon": "FileText",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "935579dd-a0e0-41e6-a61d-9c2e8689835e",
            "name": "Free Hold Land",
            "value": "freehold_land",
            "icon": "FileCheck",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "8ffbdf8d-48be-47bd-92dc-fa525e34dee9",
            "name": "No Legal Issues",
            "value": "no_legal_issues",
            "icon": "ShieldCheck",
            "sort_order": 30,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "293ff4c9-8f1e-4756-bf0b-d370a30e5ac2",
        "feature_category_name": "Farm Structures",
        "feature_category_code": "farm_structures",
        "description": "Farm buildings and structures",
        "input_type": "multi_select",
        "feature_group_id": "58ab89c7-c183-47b9-b5d0-ee6789ff5844",
        "feature_group_name": "Farm Facilities",
        "feature_group_sort_order": 170,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "261620cf-ce12-4061-aa73-948cb5eb4e8c",
            "name": "Farm House/Cottage",
            "value": "farm_house_cottage",
            "icon": "Home",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "50bc169e-e8ac-41e1-8509-9473e726c754",
            "name": "Compound Wall/Fencing",
            "value": "compound_fencing",
            "icon": "Shield",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "22904061-ee7b-418d-839e-8b4dd24f4282",
            "name": "Cattle Shed",
            "value": "cattle_shed",
            "icon": "Warehouse",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "5dd4d2db-1f7c-4386-81bf-9abf647da8a6",
            "name": "Storage Room/Shed",
            "value": "storage_shed",
            "icon": "Package",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "ba95245a-a71d-4a9b-8a1b-ae4012370812",
            "name": "Poultry Area",
            "value": "poultry_area",
            "icon": "Warehouse",
            "sort_order": 50,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "6619a8db-404e-45bd-9234-41292486f92b",
        "feature_category_name": "Farm Utilities",
        "feature_category_code": "farm_utilities",
        "description": "Farm utilities",
        "input_type": "multi_select",
        "feature_group_id": "58ab89c7-c183-47b9-b5d0-ee6789ff5844",
        "feature_group_name": "Farm Facilities",
        "feature_group_sort_order": 170,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": [
          {
            "id": "4a07fe05-a6ce-4b8a-a903-0e0c6744dfe2",
            "name": "Solar Power",
            "value": "solar_power",
            "icon": "Sun",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "6986139c-a2b0-46dd-9b22-e28f4ffadb47",
            "name": "Drip Irrigation System",
            "value": "drip_irrigation",
            "icon": "Droplets",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "22caf768-3f28-4dd9-bd3b-0482c77f78f0",
            "name": "Water Tank",
            "value": "water_tank",
            "icon": "Droplets",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "3d9841f5-37d3-41d0-a43b-5736cac4d965",
            "name": "Well Maintained Road",
            "value": "maintained_road",
            "icon": "Car",
            "sort_order": 40,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "5ec4701e-f885-4f04-adb5-945a7e32f429",
        "feature_category_name": "Farm Vegetation",
        "feature_category_code": "farm_vegetation",
        "description": "Trees and plants",
        "input_type": "multi_select",
        "feature_group_id": "58ab89c7-c183-47b9-b5d0-ee6789ff5844",
        "feature_group_name": "Farm Facilities",
        "feature_group_sort_order": 170,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": [
          {
            "id": "a57ed766-6a06-43dc-8309-9342e95c7c32",
            "name": "Fruit Trees",
            "value": "fruit_trees",
            "icon": "Trees",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "ca09d089-f12f-4a5f-8db5-e1ab2e371902",
            "name": "Coconut Trees",
            "value": "coconut_trees",
            "icon": "PalmTree",
            "sort_order": 20,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "3a2ffa48-f0fb-4338-bde6-fe6f426fff9e",
        "feature_category_name": "Recreational Amenities",
        "feature_category_code": "farm_recreational",
        "description": "Recreational features",
        "input_type": "multi_select",
        "feature_group_id": "1038b46b-d5de-436f-8bbd-20e82e8053e4",
        "feature_group_name": "Recreational Features",
        "feature_group_sort_order": 180,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "de85acce-0e90-4956-98bc-74cc231e26b4",
            "name": "Swimming Pool",
            "value": "swimming_pool",
            "icon": "Droplets",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "d3d3593f-0fa0-4945-838e-95c57134fe0e",
            "name": "Gazebo/Sit-out Area",
            "value": "gazebo_sitout",
            "icon": "Sun",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "f4574ae4-d832-4180-a1d1-82f6e613a1d5",
            "name": "Walking Path",
            "value": "walking_path",
            "icon": "Footprints",
            "sort_order": 30,
            "is_active": true
          }
        ]
      }
    ]
  },
  "1a91f559-98de-47b7-9aaa-30d480622301": {
    "property_category_id": "1a91f559-98de-47b7-9aaa-30d480622301",
    "property_category_name": "Commercial land",
    "mappings": [
      {
        "feature_category_id": "a77ec5b6-147b-4f2c-b612-ed65c9966a74",
        "feature_category_name": "Additional Comments",
        "feature_category_code": "layout_comments",
        "description": "Gold coin, Patta Free, Registration Free, etc.",
        "input_type": "text",
        "feature_group_id": "371c34b1-1819-48ac-a66b-b4bab6b1cc9a",
        "feature_group_name": "Additional Details",
        "feature_group_sort_order": 120,
        "is_mandatory": false,
        "is_filterable": false,
        "sort_order": 10,
        "is_active": true,
        "options": []
      },
      {
        "feature_category_id": "fdf4d193-ecf7-4177-8eed-67f689acdea9",
        "feature_category_name": "Building Amenities",
        "feature_category_code": "house_building_amenities",
        "description": "Select building amenities",
        "input_type": "multi_select",
        "feature_group_id": "de34425f-f93c-4a98-a6d7-1cc06a9c345e",
        "feature_group_name": "Building Features",
        "feature_group_sort_order": 30,
        "is_mandatory": false,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "d6c9097c-a35b-417d-8160-dc6aa4dfa73b",
            "name": "Borewell Water",
            "value": "borewell_water",
            "icon": "Droplets",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "139b3319-05a4-4653-848c-3ec42aab999f",
            "name": "Corporation Water",
            "value": "corporation_water",
            "icon": "Droplets",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "7c4c1d97-ecbd-4c5f-ba76-dfdc844fb88c",
            "name": "3-Phase EB",
            "value": "three_phase_eb",
            "icon": "Zap",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "f2fe2290-3a1a-475e-a09a-7155688e58dc",
            "name": "UPS/Inverter",
            "value": "ups_inverter",
            "icon": "PlugZap",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "6e910e17-dee1-4953-9883-480231c1a637",
            "name": "Underground Drainage",
            "value": "underground_drainage",
            "icon": "ArrowDown",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "b313fd86-2378-494e-8a48-1d21da74b502",
            "name": "CCTV",
            "value": "cctv",
            "icon": "Camera",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "49d2fe86-6475-4fcf-9c30-dada167419ed",
            "name": "Lift",
            "value": "lift",
            "icon": "Elevator",
            "sort_order": 70,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "a2579f55-96b9-4c7f-85c4-9eb03f0a461f",
        "feature_category_name": "Built-up Area",
        "feature_category_code": "house_builtup_area",
        "description": "Total built-up area in sqft",
        "input_type": "numeric",
        "feature_group_id": "e4218f16-bab1-47da-b60c-fb27ec7b3453",
        "feature_group_name": "Structure Features",
        "feature_group_sort_order": 10,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 30,
        "is_active": true,
        "options": []
      },
      {
        "feature_category_id": "0be62819-f1bd-4d99-9c0b-f7f79b346620",
        "feature_category_name": "Plot Facing",
        "feature_category_code": "plot_facing",
        "description": "Direction the plot faces",
        "input_type": "single_select",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 10,
        "is_active": true,
        "options": [
          {
            "id": "4a96ad97-f626-4a0f-9b6b-77334175d8ba",
            "name": "East",
            "value": "east",
            "icon": "Sun",
            "sort_order": 10,
            "is_active": true
          },
          {
            "id": "89a553d9-fce4-4a3f-8fbc-33ff239ed27f",
            "name": "West",
            "value": "west",
            "icon": "Sun",
            "sort_order": 20,
            "is_active": true
          },
          {
            "id": "f3cda025-db4a-4d27-b917-8d97f436ae17",
            "name": "North",
            "value": "north",
            "icon": "ArrowUp",
            "sort_order": 30,
            "is_active": true
          },
          {
            "id": "35c382b2-bc54-45f9-a2f1-0c313c8e80a1",
            "name": "South",
            "value": "south",
            "icon": "ArrowDown",
            "sort_order": 40,
            "is_active": true
          },
          {
            "id": "203551c5-a8e1-40b9-b85b-88becfe72df2",
            "name": "North-East",
            "value": "north_east",
            "icon": "Sun",
            "sort_order": 50,
            "is_active": true
          },
          {
            "id": "683430f0-87dd-41c8-9674-90e11c5ff240",
            "name": "North-West",
            "value": "north_west",
            "icon": "Sun",
            "sort_order": 60,
            "is_active": true
          },
          {
            "id": "17f42c46-8b13-4813-9594-7147fcf0b025",
            "name": "South-East",
            "value": "south_east",
            "icon": "Sun",
            "sort_order": 70,
            "is_active": true
          },
          {
            "id": "e6e7ce70-0942-4cfe-b4a5-3aeed53d9c3f",
            "name": "South-West",
            "value": "south_west",
            "icon": "Sun",
            "sort_order": 80,
            "is_active": true
          }
        ]
      },
      {
        "feature_category_id": "e69e4433-8320-4826-9368-efebbb5f8dec",
        "feature_category_name": "Road Width",
        "feature_category_code": "plot_road_width",
        "description": "Road width in feet",
        "input_type": "numeric",
        "feature_group_id": "be89f71f-f0bc-4d78-837f-d81bb75b8f12",
        "feature_group_name": "Plot Details",
        "feature_group_sort_order": 60,
        "is_mandatory": true,
        "is_filterable": true,
        "sort_order": 20,
        "is_active": true,
        "options": []
      }
    ]
  }
} as unknown as Record<string, GetAllPropertyCategoryFeatureMappingDTO>
