import React from "react";
import { View, StyleSheet } from "react-native";
import { VlCPlayerView } from "react-native-vlc-media-player";

export type VideoPlayerProps = {
  uri: string;
  autoplay?: boolean;
};

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  uri,
  autoplay = true,
}) => {
  return (
    <View style={styles.container}>
      <VlCPlayerView
        style={styles.player}
        source={{ uri }}
        autoplay={autoplay}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#000",
  },
  player: {
    flex: 1,
  },
});
