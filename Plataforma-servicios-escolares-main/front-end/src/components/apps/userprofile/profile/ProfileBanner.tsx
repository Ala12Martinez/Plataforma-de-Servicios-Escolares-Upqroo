// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React from "react";
import ProfileTab from "./ProfileTab";
import BlankCard from "../../../shared/BlankCard";

const ProfileBanner = ({ onTabChange, situation }) => {
  return (
    <BlankCard>
      <ProfileTab onTabChange={onTabChange} initialTab={situation} />
    </BlankCard>
  );
};

export default ProfileBanner;
