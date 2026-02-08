import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={rootStyles.screen}>
      <ScrollView
        contentContainerStyle={rootStyles.container}
        style={rootStyles.scroll}
      >
        <Header title="OOTD_EVERYDAY" />
        <PostHeader />
        <OutfitImage />
        <PostIcons />
        <PostContent />
      </ScrollView>
      <Footer />
    </View>
  );
}

const rootStyles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    gap: 14,
    paddingVertical: 50,
    backgroundColor: "#ffffff",
  },
  screen: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  scroll: {
    flex: 1,
  },
  bigTitle: {
    fontSize: 22,
    fontWeight: "900",
  },
  smallNote: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 4,
  },
});

function Footer() {
  return (
    <View style={{ paddingVertical: 40, alignItems: "center" }}>
      <Text style={{ fontSize: 12, color: "gray" }}>
        I completely forgot the footer until it was too late
      </Text>
    </View>
  );
}

function Header({ title }: { title: string }) {
  return (
    <View style={header.wrapper}>
      <Text style={header.left}>{"<"}</Text>
      <View style={header.centerColumn}>
        <Text style={header.title}>{title}</Text>
        <Text style={header.posts}>Posts</Text>
      </View>
      <View style={header.rightPlaceholder} />
    </View>
  );
}

const header = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  left: {
    width: 20,
    fontWeight: "300",
    fontSize: 60,
    color: "#111",
    textAlign: "left",
    paddingLeft: 4,
  },
  centerColumn: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
  },
  posts: {
    fontSize: 12,
    color: "gray",
    marginTop: 2,
  },
  rightPlaceholder: {
    width: 50,
  },
});

function PostHeader() {
  return (
    <View style={postHeaderStyles.container}>
      <Image
        source={require("./rsrcs/Profile_Photo.jpg")}
        style={postHeaderStyles.profileImage}
      />
      <View style={postHeaderStyles.textWrap}>
        <Text style={postHeaderStyles.username}>ootd_everyday</Text>
        <Text style={postHeaderStyles.via}>via frenchie_fry39</Text>
      </View>
      <Text style={postHeaderStyles.dots}>⋯</Text>
    </View>
  );
}

const postHeaderStyles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  profileImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  textWrap: {
    flex: 1,
    justifyContent: "center",
  },
  username: {
    fontWeight: "700",
    fontSize: 14,
  },
  via: {
    fontSize: 12,
    color: "gray",
    marginTop: 2,
  },
  dots: {
    fontSize: 20,
  },
});

function OutfitImage() {
  return (
    <View style={imageStyles.container}>
      <Image
        source={require("./rsrcs/main_img.png")}
        style={imageStyles.image}
        resizeMode="cover"
      />
    </View>
  );
}

const imageStyles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#f2f2f2",
  },
  image: {
    width: "100%",
    height: 380,
  },
});

function PostIcons() {
  return (
    <View style={iconStyles.container}>
      <Image
        source={require("./rsrcs/icons.png")}
        style={iconStyles.iconsBar}
        resizeMode="contain"
      />
    </View>
  );
}

const iconStyles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 8,
  },
  iconsBar: {
    width: "100%",
  },
});

function PostContent() {
  return (
    <View style={contentStyles.container}>
      <View style={contentStyles.profilesContainer}>
        <View style={contentStyles.profilesContainer}>
          <Image
            source={require("./rsrcs/profile2.jpg")}
            style={contentStyles.profileImage}
            resizeMode="contain"
          />
          <Image
            source={require("./rsrcs/profile3.jpg")}
            style={[
              contentStyles.profileImage,
              contentStyles.profileImageOverlap,
            ]}
            resizeMode="contain"
          />
          <Image
            source={require("./rsrcs/profile4.png")}
            style={[
              contentStyles.profileImage,
              contentStyles.profileImageOverlap,
            ]}
            resizeMode="contain"
          />
        </View>
        <Text style={contentStyles.likesText}>
          <Text>
            <Text> Liked by </Text>
            <Text style={contentStyles.bold}>paisley.print.48</Text>
            <Text> and </Text>
            <Text style={contentStyles.bold}>7 others</Text>
          </Text>
        </Text>
      </View>
      <View style={contentStyles.caption}>
        <Text>
          <Text style={contentStyles.bold}>frencie_fry39</Text>
          <Text> Fresh shot on a sunny day!</Text>
        </Text>
      </View>
      <Text style={contentStyles.viewComments}>View all 12 comments</Text>
      <View style={contentStyles.commentRow}>
        <Text style={contentStyles.commentUser}>lil_wyatt838 </Text>
        <Text style={contentStyles.commentText}>Awesome tones</Text>
      </View>
      <View style={contentStyles.commentRow}>
        <Text style={contentStyles.commentUser}>pia.in.a.pod </Text>
        <Text style={contentStyles.commentText}>Gorg. Love it! ❤️</Text>
      </View>
      <Text style={contentStyles.timestamp}>1 day ago</Text>
    </View>
  );
}

const contentStyles = StyleSheet.create({
  container: {
    paddingVertical: 4,
    gap: 6,
  },
  profilesContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileImage: {
    width: 30,
    height: 30,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "white",
  },
  profileImageOverlap: {
    marginLeft: -12,
  },
  likesText: {
    fontSize: 13,
  },
  bold: {
    fontWeight: "700",
  },
  caption: {
    fontSize: 14,
    marginTop: 4,
  },
  viewComments: {
    color: "gray",
    fontSize: 13,
    marginTop: 6,
  },
  commentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 4,
  },
  commentUser: {
    fontWeight: "700",
    fontSize: 13,
  },
  commentText: {
    fontSize: 13,
    flexShrink: 1,
  },
  timestamp: {
    color: "gray",
    fontSize: 11,
    marginTop: 8,
  },
});
