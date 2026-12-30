import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";

const venues = [
  {
    id: 1,
    name: "Whiskeria 2G",
    type: "Bar & Música Ao Vivo",
    category: "bar",
    city: "Rio de Janeiro",
    distance: "0.3 km",
    heat: 98,
    tag: "🔥 Em Alta",
    tagColor: "#FF4D4D",
    stories: 24,
    color: "#1a0a2e",
    accent: "#dddddd",
    emoji: "🎸",
    pin: { top: "30%", left: "30%" },
  },
  {
    id: 2,
    name: "Rios Sport Mix",
    type: "Bar & Música Ao Vivo",
    category: "bar",
    city: "Rio de Janeiro",
    distance: "0.7 km",
    heat: 91,
    tag: "⚡ Lotado",
    tagColor: "#FACC15",
    stories: 17,
    color: "#0a1a2e",
    accent: "#38bdf8",
    emoji: "🎧",
    pin: { top: "25%", left: "70%" },
  },
  {
    id: 3,
    name: "Cervejaria Gazela",
    type: "Club & Música Ao Vivo",
    category: "bar",
    city: "Rio de Janeiro",
    distance: "1.1 km",
    heat: 76,
    tag: "🍺 Popular",
    tagColor: "#4ADE80",
    stories: 9,
    color: "#1a1a0a",
    accent: "#fbbf24",
    emoji: "🍺",
    pin: { top: "43%", left: "22%" },
  },
  {
    id: 4,
    name: "Pérola do Bolhão",
    type: "Bar Vintage",
    category: "bar",
    city: "Rio de Janeiro",
    distance: "1.4 km",
    heat: 83,
    tag: "✨ Destaque",
    tagColor: "#A78BFA",
    stories: 13,
    color: "#1a0a0a",
    accent: "#fb7185",
    emoji: "🍷",
    pin: { top: "42%", left: "74%" },
  },
  {
    id: 5,
    name: "Ginkeria Lounge",
    type: "Drinkeria",
    category: "boate",
    city: "Rio de Janeiro",
    distance: "4.4 km",
    heat: 77,
    tag: "✨ Destaque",
    tagColor: "#7c3aed",
    stories: 13,
    color: "#091ade",
    accent: "#e60be2",
    emoji: "🍸",
    pin: { top: "60%", left: "28%" },
  },
  {
    id: 6,
    name: "Chororo Bar",
    type: "Bar & Música Ao Vivo",
    category: "bar",
    city: "Rio de Janeiro",
    distance: "1 km",
    heat: 97,
    tag: "✨ Destaque",
    tagColor: "#7c3aed",
    stories: 13,
    color: "#091ade",
    accent: "#e60be2",
    emoji: "🎵",
    pin: { top: "62%", left: "70%" },
  },
];

const stories = [
  { id: 1, user: "2G", venue: "Plano B", color: "#7c3aed", emoji: "🎸", time: "2m" },
  { id: 2, user: "Rios Mix", venue: "Base", color: "#0ea5e9", emoji: "🎧", time: "8m" },
  { id: 3, user: "Cervejaria", venue: "Gazela", color: "#d97706", emoji: "🍺", time: "15m" },
  { id: 4, user: "ProNight", venue: "Pérola", color: "#db2777", emoji: "🍷", time: "23m" },
  { id: 5, user: "RioMix", venue: "Plano B", color: "#059669", emoji: "🎵", time: "31m" },
];

const HeatBar = ({ value }) => {
  const fillColor =
    value > 90 ? "#ff4d4d" : value > 75 ? "#facc15" : "#4ade80";

  return (
    <View style={styles.heatRow}>
      <View style={styles.heatTrack}>
        <View
          style={[
            styles.heatFill,
            { width: `${value}%`, backgroundColor: fillColor },
          ]}
        />
      </View>
      <Text style={styles.heatText}>{value}%</Text>
    </View>
  );
};

const BottomNav = ({ active, setScreen }) => {
  const tabs = [
    { id: "feed", icon: "⚡", label: "Feed" },
    { id: "map", icon: "📍", label: "Mapa" },
    { id: "story", icon: "◉", label: "", isCenter: true },
    { id: "search", icon: "🔍", label: "Buscar" },
    { id: "profile", icon: "👤", label: "Perfil" },
  ];

  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.id}
          onPress={() => tab.id !== "search" && setScreen(tab.id)}
          style={tab.isCenter ? styles.navCenterBtn : styles.navBtn}
          activeOpacity={0.75}
        >
          <Text style={tab.isCenter ? styles.navCenterIcon : styles.navIcon}>
            {tab.icon}
          </Text>
          {!tab.isCenter && (
            <Text
              style={[
                styles.navLabel,
                {
                  color: active === tab.id ? "#c084fc" : "#666",
                  fontWeight: active === tab.id ? "700" : "400",
                },
              ]}
            >
              {tab.label}
            </Text>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
};

const FeedScreen = ({ setScreen, setSelectedVenue }) => (
  <ScrollView
    style={styles.flex}
    contentContainerStyle={{ paddingBottom: 24 }}
    showsVerticalScrollIndicator={false}
  >
    {/* Header */}
    <View style={styles.header}>
      <View>
        <Text style={styles.headerSub}>RIO DE JANEIRO · AGORA</Text>
        <Text style={styles.headerTitle}>ProNight</Text>
      </View>
      <TouchableOpacity style={styles.bellBtn} activeOpacity={0.75}>
        <Text style={{ fontSize: 18 }}>🔔</Text>
      </TouchableOpacity>
    </View>

    {/* Stories */}
    <View style={styles.storiesSection}>
      <Text style={styles.sectionLabel}>AGORA NOS BARES</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
      >
        <View style={styles.storyItem}>
          <TouchableOpacity style={styles.addStoryCircle} activeOpacity={0.75}>
            <Text style={{ fontSize: 24, color: "#c084fc" }}>+</Text>
          </TouchableOpacity>
          <Text style={styles.storyUser}>Partilhar</Text>
        </View>

        {stories.map((s) => (
          <TouchableOpacity
            key={s.id}
            style={styles.storyItem}
            onPress={() => setScreen("story")}
            activeOpacity={0.75}
          >
            <View
              style={[
                styles.storyCircle,
                { backgroundColor: s.color, borderColor: s.color },
              ]}
            >
              <Text style={{ fontSize: 24 }}>{s.emoji}</Text>
            </View>
            <Text style={styles.storyUser} numberOfLines={1}>
              {s.user}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>

    {/* Trending divider */}
    <View style={styles.trendingRow}>
      <Text style={styles.sectionLabelNoPad}>EM ALTA ESTA NOITE</Text>
      <View style={styles.divider} />
    </View>

    {/* Venue Cards */}
    <View style={{ paddingHorizontal: 16, gap: 12 }}>
      {venues.map((v) => (
        <TouchableOpacity
          key={v.id}
          onPress={() => {
            setSelectedVenue(v);
            setScreen("venue");
          }}
          activeOpacity={0.85}
          style={[
            styles.venueCard,
            { backgroundColor: v.color, borderColor: `${v.accent}33` },
          ]}
        >
          <View style={styles.cardTop}>
            <View style={styles.cardInfo}>
              <View
                style={[
                  styles.venueEmojiBox,
                  {
                    backgroundColor: `${v.accent}22`,
                    borderColor: `${v.accent}44`,
                  },
                ]}
              >
                <Text style={{ fontSize: 24 }}>{v.emoji}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.venueName}>{v.name}</Text>
                <Text style={styles.venueType}>{v.type}</Text>
              </View>
            </View>

            <View
              style={[
                styles.tagBadge,
                {
                  backgroundColor: `${v.tagColor}22`,
                  borderColor: `${v.tagColor}66`,
                },
              ]}
            >
              <Text style={[styles.tagText, { color: v.tagColor }]}>
                {v.tag}
              </Text>
            </View>
          </View>

          <HeatBar value={v.heat} />

          <View style={styles.cardBottom}>
            <View style={{ flexDirection: "row", gap: 14 }}>
              <Text style={styles.metaText}>📍 {v.distance}</Text>
              <Text style={styles.metaText}>📸 {v.stories} stories</Text>
            </View>
            <View
              style={[
                styles.verBtn,
                {
                  backgroundColor: `${v.accent}22`,
                  borderColor: `${v.accent}55`,
                },
              ]}
            >
              <Text style={[styles.verText, { color: v.accent }]}>Ver →</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  </ScrollView>
);

const MapScreen = () => (
  <View style={[styles.flex, { backgroundColor: "#0d0d14" }]}>
    {/* Search Bar */}
    <View style={styles.mapSearchWrap}>
      <View style={styles.mapSearchBox}>
        <Text style={{ fontSize: 16 }}>🔍</Text>
        <Text style={{ color: "#777", fontSize: 14 }}>
          Buscar perto de mim...
        </Text>
      </View>
    </View>

    {/* Pins */}
    <View style={styles.flex}>
      {venues.map((v) => (
        <View
          key={v.id}
          style={[
            styles.mapPinWrap,
            { top: v.pin.top, left: v.pin.left },
          ]}
        >
          <View
            style={[
              styles.mapPinCircle,
              { backgroundColor: v.color, borderColor: v.accent },
            ]}
          >
            <Text style={{ fontSize: 18 }}>{v.emoji}</Text>
          </View>
          <View style={[styles.mapPinLabel, { borderColor: `${v.accent}66` }]}>
            <Text style={styles.mapPinText}>{v.name}</Text>
          </View>
        </View>
      ))}

      {/* User dot */}
      <View style={styles.userDotWrap}>
        <View style={styles.userDot} />
      </View>
    </View>

    {/* Bottom sheet */}
    <View style={styles.mapBottom}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8, marginBottom: 12 }}
      >
        {["Tudo", "Bares", "Clubs", "Restaurantes"].map((f) => (
          <View
            key={f}
            style={[
              styles.filterPill,
              f === "Tudo" && styles.filterPillActive,
            ]}
          >
            <Text
              style={{
                fontSize: 12,
                color: "#fff",
                fontWeight: f === "Tudo" ? "700" : "400",
              }}
            >
              {f}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.mapCard}>
        <Text style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>
          📍 {venues.length} locais encontrados perto de ti
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10 }}
        >
          {venues.map((v) => (
            <View
              key={v.id}
              style={[
                styles.mapMiniCard,
                {
                  backgroundColor: `${v.accent}15`,
                  borderColor: `${v.accent}44`,
                },
              ]}
            >
              <Text style={{ fontSize: 18 }}>{v.emoji}</Text>
              <View>
                <Text
                  style={{ fontSize: 12, fontWeight: "700", color: "#fff" }}
                >
                  {v.name}
                </Text>
                <Text style={{ fontSize: 10, color: "#888" }}>
                  {v.distance}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  </View>
);

const StoryScreen = ({ setScreen }) => {
  const [storyIdx, setStoryIdx] = useState(0);
  const current = stories[storyIdx];

  return (
    <View style={[styles.flex, { backgroundColor: current.color }]}>
      {/* Progress bars */}
      <View style={styles.storyProgressRow}>
        {stories.map((_, i) => (
          <View key={i} style={styles.storyProgressTrack}>
            <View
              style={[
                styles.storyProgressFill,
                { width: i < storyIdx ? "100%" : i === storyIdx ? "60%" : "0%" },
              ]}
            />
          </View>
        ))}
      </View>

      {/* Top bar */}
      <View style={styles.storyTopBar}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={styles.storyAvatar}>
            <Text style={{ fontSize: 18 }}>{current.emoji}</Text>
          </View>
          <View>
            <Text style={{ fontSize: 13, fontWeight: "700", color: "#fff" }}>
              {current.venue}
            </Text>
            <Text style={{ fontSize: 11, color: "rgba(255,255,255,0.75)" }}>
              por @{current.user} · {current.time} atrás
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => setScreen("feed")}
          style={styles.closeBtn}
        >
          <Text style={{ color: "#fff", fontSize: 16 }}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* Center content + tap areas */}
      <View style={styles.storyCenter}>
        <Text style={{ fontSize: 80 }}>{current.emoji}</Text>
        <View style={styles.storyCaptionBox}>
          <Text style={styles.storyCaptionTitle}>{current.venue}</Text>
          <Text style={styles.storyCaptionSub}>Está animadíssimo agora! 🔥</Text>
        </View>

        <View style={styles.storyTapOverlay}>
          <TouchableOpacity
            style={styles.flex}
            onPress={() => setStoryIdx(Math.max(0, storyIdx - 1))}
          />
          <TouchableOpacity
            style={styles.flex}
            onPress={() =>
              setStoryIdx(Math.min(stories.length - 1, storyIdx + 1))
            }
          />
        </View>
      </View>

      {/* Bottom reply */}
      <View style={styles.storyReplyRow}>
        <View style={styles.storyInputFake}>
          <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
            Enviar mensagem...
          </Text>
        </View>
        <TouchableOpacity style={styles.storyHeartBtn}>
          <Text style={{ fontSize: 20 }}>❤️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const VenueScreen = ({ venue, setScreen }) => {
  const v = venue || venues[0];

  return (
    <ScrollView style={styles.flex} showsVerticalScrollIndicator={false}>
      <View style={[styles.venueHero, { backgroundColor: v.color }]}>
        <TouchableOpacity
          onPress={() => setScreen("feed")}
          style={styles.backBtn}
        >
          <Text style={{ color: "#fff", fontSize: 18 }}>←</Text>
        </TouchableOpacity>

        <View
          style={[
            styles.venueHeroBadge,
            {
              backgroundColor: `${v.tagColor}22`,
              borderColor: `${v.tagColor}66`,
            },
          ]}
        >
          <Text style={[styles.tagText, { color: v.tagColor }]}>{v.tag}</Text>
        </View>

        <Text style={{ fontSize: 64 }}>{v.emoji}</Text>
      </View>

      <View style={{ padding: 16, paddingBottom: 32 }}>
        <Text style={styles.venueDetailTitle}>{v.name}</Text>
        <View style={{ flexDirection: "row", gap: 16, marginBottom: 16 }}>
          <Text style={styles.venueType}>{v.type}</Text>
          <Text style={styles.venueType}>📍 {v.distance}</Text>
        </View>

        <View style={styles.panelBox}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <Text style={{ fontSize: 13, color: "#aaa" }}>
              Nível de animação
            </Text>
            <Text
              style={{ fontSize: 13, color: v.accent, fontWeight: "700" }}
            >
              {v.heat}% 🔥
            </Text>
          </View>
          <HeatBar value={v.heat} />
        </View>

        <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
          {[
            { icon: "📸", value: String(v.stories), label: "Stories" },
            { icon: "👥", value: "87", label: "Aqui agora" },
            { icon: "⭐", value: "4.8", label: "Avaliação" },
          ].map((stat) => (
            <View key={stat.label} style={styles.statBox}>
              <Text style={{ fontSize: 20 }}>{stat.icon}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.ctaBtn} activeOpacity={0.85}>
          <Text style={styles.ctaBtnText}>📸 Partilhar story aqui</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const ProfileScreen = () => (
  <ScrollView style={styles.flex} showsVerticalScrollIndicator={false}>
    <View style={styles.profileHeader}>
      <View style={styles.profileTop}>
        <View style={styles.profileAvatar}>
          <Text style={{ fontSize: 32 }}>🧑</Text>
        </View>
        <View>
          <Text style={{ fontSize: 20, fontWeight: "800", color: "#fff" }}>
            Henrique
          </Text>
          <Text style={{ fontSize: 13, color: "#888" }}>
            @henrique · Porto 📍
          </Text>
          <View style={styles.profileBadge}>
            <Text style={{ fontSize: 11, color: "#c084fc" }}>
              ✨ Nightlifer
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.profileStatsRow}>
        {[
          { value: "23", label: "Stories" },
          { value: "148", label: "Seguindo" },
          { value: "312", label: "Seguidores" },
        ].map((s, i) => (
          <View
            key={s.label}
            style={[
              styles.profileStatCell,
              i > 0 && {
                borderLeftWidth: 1,
                borderLeftColor: "rgba(255,255,255,0.07)",
              },
            ]}
          >
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>
    </View>

    <View style={{ paddingHorizontal: 16, paddingBottom: 24 }}>
      <Text style={styles.sectionLabelNoPad}>OS TEUS LOCAIS FAVORITOS</Text>
      <View style={{ gap: 8, marginTop: 10 }}>
        {venues.slice(0, 3).map((v) => (
          <View key={v.id} style={styles.favRow}>
            <View
              style={[
                styles.favEmojiBox,
                { backgroundColor: `${v.accent}22` },
              ]}
            >
              <Text style={{ fontSize: 20 }}>{v.emoji}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 14, fontWeight: "700", color: "#fff" }}
              >
                {v.name}
              </Text>
              <Text style={{ fontSize: 11, color: "#666" }}>{v.type}</Text>
            </View>
            <Text style={{ fontSize: 14, color: v.accent }}>♥</Text>
          </View>
        ))}
      </View>
    </View>
  </ScrollView>
);

export default function App() {
  const [screen, setScreen] = useState("feed");
  const [selectedVenue, setSelectedVenue] = useState(null);

  const renderScreen = () => {
    switch (screen) {
      case "feed":
        return (
          <FeedScreen
            setScreen={setScreen}
            setSelectedVenue={setSelectedVenue}
          />
        );
      case "map":
        return <MapScreen />;
      case "story":
        return <StoryScreen setScreen={setScreen} />;
      case "venue":
        return <VenueScreen venue={selectedVenue} setScreen={setScreen} />;
      case "profile":
        return <ProfileScreen />;
      default:
        return (
          <FeedScreen
            setScreen={setScreen}
            setSelectedVenue={setSelectedVenue}
          />
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080810" />
      <View style={styles.flex}>{renderScreen()}</View>
      {screen !== "story" && (
        <BottomNav active={screen} setScreen={setScreen} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: "#080810" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerSub: { fontSize: 11, color: "#888", letterSpacing: 2 },
  headerTitle: { fontSize: 26, fontWeight: "800", color: "#c084fc" },
  bellBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#7c3aed",
    alignItems: "center",
    justifyContent: "center",
  },
  storiesSection: { paddingVertical: 10 },
  sectionLabel: {
    paddingLeft: 20,
    marginBottom: 8,
    fontSize: 11,
    color: "#666",
    letterSpacing: 1.5,
  },
  sectionLabelNoPad: { fontSize: 11, color: "#666", letterSpacing: 1.5 },
  storyItem: { alignItems: "center", gap: 4, width: 64 },
  addStoryCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "rgba(192,132,252,0.5)",
    backgroundColor: "rgba(192,132,252,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  storyCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2.5,
    alignItems: "center",
    justifyContent: "center",
  },
  storyUser: { fontSize: 10, color: "#aaa", textAlign: "center" },
  trendingRow: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  divider: { flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.08)" },
  venueCard: { borderRadius: 20, borderWidth: 1, padding: 16 },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 8,
  },
  cardInfo: { flexDirection: "row", gap: 12, alignItems: "center", flex: 1 },
  venueEmojiBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  venueName: { fontWeight: "700", fontSize: 16, color: "#fff" },
  venueType: { fontSize: 12, color: "#aaa", marginTop: 2 },
  tagBadge: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: { fontSize: 11, fontWeight: "600" },
  heatRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  heatTrack: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
  },
  heatFill: { height: "100%", borderRadius: 2 },
  heatText: { fontSize: 11, color: "#ccc" },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  metaText: { fontSize: 12, color: "#aaa" },
  verBtn: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  verText: { fontSize: 12, fontWeight: "600" },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 10,
    backgroundColor: "#0a0a0e",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
  },
  navBtn: { alignItems: "center", paddingHorizontal: 12, gap: 2 },
  navIcon: { fontSize: 20 },
  navLabel: { fontSize: 10 },
  navCenterBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#c084fc",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -20,
  },
  navCenterIcon: { fontSize: 22, color: "#fff" },
  mapSearchWrap: { padding: 16, zIndex: 2 },
  mapSearchBox: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  mapPinWrap: { position: "absolute", alignItems: "center" },
  mapPinCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  mapPinLabel: {
    marginTop: 4,
    backgroundColor: "rgba(13,13,20,0.92)",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  mapPinText: { fontSize: 10, color: "#fff", fontWeight: "600" },
  userDotWrap: { position: "absolute", top: "50%", left: "50%" },
  userDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#c084fc",
    borderWidth: 3,
    borderColor: "rgba(192,132,252,0.4)",
  },
  mapBottom: { padding: 16, backgroundColor: "#0a0a0e" },
  filterPill: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  filterPillActive: { backgroundColor: "#c084fc", borderColor: "#c084fc" },
  mapCard: {
    backgroundColor: "#14141c",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 18,
    padding: 14,
  },
  mapMiniCard: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  storyProgressRow: {
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  storyProgressTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.25)",
    overflow: "hidden",
  },
  storyProgressFill: { height: "100%", backgroundColor: "#fff" },
  storyTopBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  storyAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  storyCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 24,
  },
  storyCaptionBox: {
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
  },
  storyCaptionTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },
  storyCaptionSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  storyTapOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: "row",
  },
  storyReplyRow: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    padding: 16,
    paddingBottom: 24,
  },
  storyInputFake: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  storyHeartBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#c084fc",
    alignItems: "center",
    justifyContent: "center",
  },
  venueHero: {
    height: 220,
    alignItems: "center",
    justifyContent: "center",
  },
  backBtn: {
    position: "absolute",
    top: 14,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  venueHeroBadge: {
    position: "absolute",
    top: 14,
    right: 16,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  venueDetailTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 4,
  },
  panelBox: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: "center",
    gap: 2,
  },
  statValue: { fontSize: 18, fontWeight: "800", color: "#fff" },
  statLabel: { fontSize: 10, color: "#777" },
  ctaBtn: {
    backgroundColor: "#c084fc",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  ctaBtnText: { fontSize: 15, fontWeight: "700", color: "#fff" },
  profileHeader: { padding: 20 },
  profileTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 20,
  },
  profileAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#7c3aed",
    borderWidth: 3,
    borderColor: "rgba(192,132,252,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  profileBadge: {
    marginTop: 6,
    backgroundColor: "rgba(192,132,252,0.15)",
    borderWidth: 1,
    borderColor: "rgba(192,132,252,0.3)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: "flex-start",
  },
  profileStatsRow: {
    flexDirection: "row",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  profileStatCell: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.03)",
  },
  favRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    padding: 12,
  },
  favEmojiBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});