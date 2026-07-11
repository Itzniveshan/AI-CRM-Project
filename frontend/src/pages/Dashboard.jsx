import { useState } from "react";
import { Container, Typography } from "@mui/material";

import DashboardCards from "../components/DashboardCards";
import InteractionForm from "../components/InteractionForm";
import InteractionTable from "../components/InteractionTable";

function Dashboard() {
  const [refresh, setRefresh] = useState(false);

  const reloadTable = () => {
    setRefresh((prev) => !prev);
  };

  return (
    <Container sx={{ mt: 4 }}>

      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
      >
        Pharma CRM Dashboard
      </Typography>

      <DashboardCards />

      <InteractionForm onSuccess={reloadTable} />

      <InteractionTable refresh={refresh} />

    </Container>
  );
}

export default Dashboard;