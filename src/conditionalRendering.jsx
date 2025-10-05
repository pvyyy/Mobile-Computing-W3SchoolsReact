import { createRoot } from "react-dom/client";

function Goal(props) {
  const isGoal = props.isGoal;
  if (isGoal) {
    return <MadeGoal/>;
  }
  return <MissedGoal/>;
}

createRoot(document.getElementById('root21')).render(
  <Goal isGoal={false} />
);