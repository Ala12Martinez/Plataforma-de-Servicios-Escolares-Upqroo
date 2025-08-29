// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import PageContainer from "../../../components/container/PageContainer";
import ProfileBanner from "../../../components/apps/userprofile/profile/ProfileBanner";
import FollowerCard from "../../../components/apps/userprofile/followers/FollowerCard";

const Students = () => {
  const query = new URLSearchParams(location.search);
  const initialFilter = query.get("filter");
  const [situation, setSituation] = useState(initialFilter || "1");

  useEffect(() => {
    if (initialFilter) setSituation(initialFilter);
  }, [initialFilter]);

  const handleTabChange = newSituation => {
    setSituation(newSituation);
  };

  return (
    <PageContainer title="" description="">
      <Grid container spacing={3}>
        <Grid item sm={12}>
          <ProfileBanner onTabChange={handleTabChange} situation={situation} />
        </Grid>
        <Grid item sm={12}>
          <FollowerCard situation={situation} />
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default Students;
