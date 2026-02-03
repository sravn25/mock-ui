import { ENDPOINTS } from "./global";

export type EndpointOption = {
  label: string;
  method: "GET" | "POST";
  path: string;
  contentType?: string;
};

export const ENDPOINT_OPTIONS: EndpointOption[] = [
  {
    label: "RPC · Events",
    method: "POST",
    path: ENDPOINTS.rpc.events,
    contentType: "application/json",
  },
  {
    label: "Driver · Login",
    method: "POST",
    path: ENDPOINTS.driver.login,
    contentType: "application/json",
  },
  {
    label: "Driver · Change Password",
    method: "POST",
    path: ENDPOINTS.driver.changePassword,
    contentType: "application/json",
  },
  {
    label: "Driver · Trolley",
    method: "GET",
    path: ENDPOINTS.driver.trolley,
  },
  {
    label: "Driver · Customers",
    method: "GET",
    path: ENDPOINTS.driver.customers,
  },
];
