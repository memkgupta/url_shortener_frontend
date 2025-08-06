"use client";
import { useApiGet } from "@/hooks/api_hooks";
import api from "@/services/api";
import { APIResponse } from "@/types";
import { LinkAnalyticsOverview, LinkDashboard, LinkDetails, LinkUpdateProps } from "@/types/urls";
import React, { createContext, useReducer, useMemo, useEffect, useContext } from "react";

// ACTION TYPES
type Action =
  | { type: "LOAD_DETAILS"; payload: LinkDashboard["details"] }
  | { type: "LOAD_CLICKS"; payload: LinkDashboard["clicksOverTime"] }
  | { type: "LOAD_HOURLY"; payload: LinkDashboard["hourlyPattern"] }
  | { type: "CHANGE_TIME_RANGE"; payload: 30 | 7 | 1 }
  | { type: "UPDATE"; payload: LinkAnalyticsOverview };

// CONTEXT PROPS
interface LinkContextPropsType {
  state: LinkDashboard;
 
  changeTimeRange: (newTimeRange: 30 | 7 | 1) => void;
  loadDetails: ({id}:{id:string}) => Promise<void>;
  loadClicks: ({id}:{id:string}) => Promise<void>;
  loadHourlyPattern: ({id}:{id:string}) => Promise<void>;
}

// ✅ INITIAL STATE
const initialState: LinkDashboard = {
  _id: "",
  timeRange:30,
  details: {
    id: "",
    clicks:0,
    tags:[],
    originalURL: "",
    createdAt: new Date(),
    shortURL: "",
    shortCode: "",
    hasQrCode: false,
    analyticsOverview: {
      totalClicks: 0,
      agentMap: {},
      browserMap:{},
      osMap: {},
      deviceMap: {},
      countryMap:{},
    },
  },
 
  clicksOverTime: {
    length: 0,
    clicks: [],
    timeUnit: "DAY",
  },
  hourlyPattern: {
    pattern:[]
  },

};


const linkReducer = (state: LinkDashboard, action: Action): LinkDashboard => {
  switch (action.type) {
    case "LOAD_DETAILS":
      return { ...state, details: action.payload };
    case "LOAD_CLICKS":
      return { ...state, clicksOverTime: action.payload };
    case "LOAD_HOURLY":
      return { ...state, hourlyPattern: action.payload };
    case "CHANGE_TIME_RANGE":
      return { ...state, timeRange: action.payload };
    case "UPDATE":
      return { ...state, details:{...state.details,analyticsOverview:action.payload} }; // ✅ Merge updates after mutation ops
    default:
      return state;
  }
};

// ✅ CONTEXT CREATION
const LinkContext = createContext<LinkContextPropsType>({
  state: initialState,

  changeTimeRange: () => {},
  loadClicks: async ({id}:{id:string}) => {},
  loadDetails:async({id}:{id:string})=>{},
  loadHourlyPattern:async({id}:{id:string})=>{}
});

// ✅ PROVIDER
export const LinkContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(linkReducer, initialState);

const update = async (data: LinkAnalyticsOverview) => {

  dispatch({ type: "UPDATE", payload: data });
};

  const changeTimeRange = (newTimeRange: 30 | 7 | 1) =>
    dispatch({ type: "CHANGE_TIME_RANGE", payload: newTimeRange });

const loadDetails = async ({id}:{id:string}) => {
  const res = await api.get<APIResponse<LinkDetails>>(`/url/${id}`);
    const details = res.data;
    if(!details ||!details.data)
    {
        throw new Error("Something went wrong");
    }
  dispatch({ type: "LOAD_DETAILS", payload: details.data! });
};

const loadClicks = async ({id}:{id:string}) => {
  const res = await fetch(`/api/link-dashboard/clicks?range=${state.timeRange}`);
  const clicks = await res.json();
  dispatch({ type: "LOAD_CLICKS", payload: clicks });
};

const loadHourlyPattern = async ({id}:{id:string}) => {
  const res = await fetch(`/api/link-dashboard/hourly?range=${state.timeRange}`);
  const hourly = await res.json();
  dispatch({ type: "LOAD_HOURLY", payload: hourly });
};
const mergeCounts = (
  existing: Record<string, number>,
  incoming: Record<string, number>
): Record<string, number> => {
  const result = { ...existing };
  for (const [key, value] of Object.entries(incoming)) {
    result[key] = (result[key] || 0) + value; // Increment if exists, else add new
  }
  return result;
};
  const contextValue = useMemo(
    () => ({ state, update, changeTimeRange,  loadDetails,
    loadClicks,
    loadHourlyPattern,
    }),
    [state]
  );
  useEffect(()=>{

  },[state._id,state.timeRange])

   useEffect(() => {
    if(state.details.id)
    {
    const eventSource = new EventSource(`http://localhost:8000/click-events?id=${state.details.id}`);

    eventSource.onmessage = (event:MessageEvent) => {
    const updates:LinkUpdateProps = JSON.parse(event.data);
      dispatch({type:"UPDATE",payload:{
  totalClicks: state.details.analyticsOverview.totalClicks + updates.totalClicks,
        agentMap: mergeCounts(state.details.analyticsOverview.agentMap, updates.userAgentCounts),
        browserMap: mergeCounts(state.details.analyticsOverview.browserMap, updates.browserCounts),
        osMap: mergeCounts(state.details.analyticsOverview.osMap, updates.osCounts),
        deviceMap: mergeCounts(state.details.analyticsOverview.deviceMap, updates.deviceCounts),
        countryMap: mergeCounts(state.details.analyticsOverview.countryMap, updates.countryCounts),
      }})
    };

    eventSource.onerror = () => {
      console.error("SSE connection error. Closing...");
      eventSource.close(); // Optional: close if error occurs
    };

    return () => {
      eventSource.close(); // Cleanup on unmount
    };
    }

  }, [state.details.id]);

  return <LinkContext.Provider value={contextValue}>{children}</LinkContext.Provider>;
};
export const useLinkDetails = ()=>{
    return useContext(LinkContext)
}
export default LinkContext;
