import { Suspense, lazy } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function Twentyeight() {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
        hello
      <Dashboard />
    </Suspense>
  );
}

export default Twentyeight;