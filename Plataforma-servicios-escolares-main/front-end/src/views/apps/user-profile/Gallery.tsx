// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React from "react";
import { Grid } from "@mui/material";
import PageContainer from "../../../components/container/PageContainer";
import ProfileBanner from "./ProfileBannerStudent";
import GalleryCard from "../../../components/apps/userprofile/gallery/GalleryCard";

const ProfileStudent = () => {
  return (
    <PageContainer title="Perfil del alumno" description="perfil de alumno">
      <Grid container spacing={3}>
        <Grid item sm={12}>
          <ProfileBanner />
        </Grid>
        <Grid item sm={12}>
          <GalleryCard />
        </Grid>
      </Grid>
    </PageContainer>
  );
};

export default ProfileStudent;
