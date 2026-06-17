import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import App from "./App";
import Dashboard from "./page/1-dashboard/Dashboard";
import Team from "./page/2-team/Team";
import Contacts from "./page/3-contacts/Contacts";
import Invoices from "./page/4-invoices/Invoices";
import Form from "./page/5-form/Form";
import Calendar from "./page/6-calendar/Calendar";
import FAQ from "./page/7-faq/FAQ";
import BarChart from "./page/8-barChart/BarChart";
import PieChart from "./page/9-pieChart/PieChart";
import LineChart from "./page/10-lineChart/LineChart";
import Geography from "./page/11-geography/Geography";
import NotFound from "./page/12-notFound/NotFound";
import Login from "./page/login/Login";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Dashboard />} />
      <Route path="login" element={<Login />} />
      <Route path="team" element={<Team />} />

      <Route path="contacts" element={<Contacts />} />
      <Route path="invoices" element={<Invoices />} />
      <Route path="form" element={<Form />} />
      <Route path="calendar" element={<Calendar />} />
      <Route path="faq" element={<FAQ />} />
      <Route path="bar" element={<BarChart />} />
      <Route path="pie" element={<PieChart />} />
      <Route path="line" element={<LineChart />} />
      <Route path="geography" element={<Geography />} />

      <Route path="*" element={<NotFound />} />
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
