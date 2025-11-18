import { useAuth } from "@clerk/clerk-expo";
import { Redirect } from "expo-router";
import { Icon, Label, NativeTabs } from 'expo-router/unstable-native-tabs';
import React from 'react';

export default function TabLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect href="/(public)/landing" />;

  return (
      <NativeTabs>
        <NativeTabs.Trigger name="index">
          <Icon sf="house.fill" />
          <Label>Home</Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="saved">
          <Icon sf="bookmark.fill" />
          <Label>Favorites</Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="create">
          <Icon sf="plus.circle.fill" />
          <Label>Create</Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="notifications">
          <Icon sf="bell.fill" />
          <Label>Notifs</Label>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="profile">
          <Icon sf="person.crop.circle.fill" />
          <Label>Profile</Label>
        </NativeTabs.Trigger>
      </NativeTabs>
  );
}
