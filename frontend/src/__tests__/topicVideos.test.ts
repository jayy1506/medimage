import { describe, it, expect } from "vitest";
import {
  extractYouTubeVideoId,
  buildYouTubeEmbedUrl,
  getTopicVideos,
} from "../data/topicVideos";
import { DLMDA_VIDEOS_REGISTRY } from "../data/dlmdaVideos";
import { DL_MODULES } from "../data/dlmdaData";
import {
  MTIP_TOPIC_VIDEO_DISCOVERY,
  MTIP_SUBTOPIC_RESOURCES,
  getMtipDiscoveryForTopic,
  getMtipSubtopicsForTopic,
} from "../data/mtipVideoResources";
import { ALL_MODULES } from "../data/curriculumData";

describe("YouTube Video Lecture integration", () => {
  it("extracts video IDs from standard, shortened, Shorts, and embed URLs", () => {
    expect(extractYouTubeVideoId("https://www.youtube.com/watch?v=T2gdCk6SOIc")).toBe("T2gdCk6SOIc");
    expect(extractYouTubeVideoId("https://youtu.be/T2gdCk6SOIc?si=FUnG3-7m1RLFXP7l")).toBe("T2gdCk6SOIc");
    expect(extractYouTubeVideoId("https://youtube.com/shorts/BWbr3LDunv8?feature=share")).toBe("BWbr3LDunv8");
    expect(extractYouTubeVideoId("https://www.youtube.com/embed/mvMO7CsU2To")).toBe("mvMO7CsU2To");
  });

  it("returns null for invalid or non-YouTube URLs", () => {
    expect(extractYouTubeVideoId("")).toBeNull();
    expect(extractYouTubeVideoId("not-a-url")).toBeNull();
    expect(extractYouTubeVideoId("https://example.com/watch?v=T2gdCk6SOIc")).toBeNull();
    expect(extractYouTubeVideoId("https://youtu.be/too-short")).toBeNull();
  });

  it("builds privacy-enhanced embed URL with autoplay disabled", () => {
    const embed = buildYouTubeEmbedUrl("T2gdCk6SOIc");
    expect(embed).toContain("https://www.youtube-nocookie.com/embed/T2gdCk6SOIc");
    expect(embed).toContain("autoplay=0");
    expect(embed).toContain("fs=1");
  });

  it("maps Module 1 Topics 1 through 8 to validated YouTube video IDs", () => {
    expect(getTopicVideos("m1-t1-radiology").map((v) => extractYouTubeVideoId(v.url))).toEqual(["T2gdCk6SOIc"]);
    expect(getTopicVideos("m1-t2-electromagnetic-spectrum").map((v) => extractYouTubeVideoId(v.url))).toEqual(["qokg3JEV4hg"]);
    expect(getTopicVideos("m1-t3-xray-physics").map((v) => extractYouTubeVideoId(v.url))).toEqual(["BWbr3LDunv8"]);
    expect(getTopicVideos("m1-t4-attenuation-imaging").map((v) => extractYouTubeVideoId(v.url))).toEqual(["HoXU_rzdU5o"]);
    expect(getTopicVideos("m1-t5-computed-tomography").map((v) => extractYouTubeVideoId(v.url))).toEqual(["mvMO7CsU2To"]);
    expect(getTopicVideos("m1-t6-mri-tomography").map((v) => extractYouTubeVideoId(v.url))).toEqual(["4AMWhOWeCVE"]);
    expect(getTopicVideos("m1-t7-ultrasound").map((v) => extractYouTubeVideoId(v.url))).toEqual(["kxNxB-XZUR0"]);
    expect(getTopicVideos("m1-t8-nuclear-medicine").map((v) => extractYouTubeVideoId(v.url))).toEqual(["_NSyAEi12M0"]);
  });

  it("maps all 36 canonical MTIP topics to direct embeddable YouTube videos without search-result URLs", () => {
    const allMtipSlugs = ALL_MODULES.flatMap((m) => m.topics.map((t) => t.slug));
    expect(allMtipSlugs.length).toBe(36);
    for (const slug of allMtipSlugs) {
      const vids = getTopicVideos(slug);
      expect(vids.length).toBeGreaterThanOrEqual(1);
      for (const v of vids) {
        expect(v.embeddable).toBe(true);
        expect(v.url.includes("results?search_query=")).toBe(false);
        expect(extractYouTubeVideoId(v.url)).not.toBeNull();
        expect(Boolean(v.title)).toBe(true);
        expect(Boolean(v.channelName)).toBe(true);
      }
    }
  });

  it("maps Module 2 Topics 1 through 5", () => {
    expect(getTopicVideos("m2-t1-image-databases").map((v) => extractYouTubeVideoId(v.url))).toEqual(["bOv-mbZE1Nk"]);
    expect(getTopicVideos("m2-t2-intensity-operations").map((v) => extractYouTubeVideoId(v.url))).toEqual(["gIyWeMUfYCQ"]);
    expect(getTopicVideos("m2-t3-filter-operations").map((v) => extractYouTubeVideoId(v.url))).toEqual(["yb2tPt0QVPY"]);
    expect(getTopicVideos("m2-t4-clinical-segmentation").map((v) => extractYouTubeVideoId(v.url))).toEqual(["NhdzGfB1q74"]);
    expect(getTopicVideos("m2-t5-spatial-transforms").map((v) => extractYouTubeVideoId(v.url))).toEqual(["3Zd4LJA9lJc"]);
  });

  it("maps all 34 DLMDA topic & sensor-subtopic video entries cleanly without embedding search links", () => {
    const allDlSlugs = DL_MODULES.flatMap((m) => m.topics.map((t) => t.slug));
    expect(allDlSlugs.length).toBe(31);
    for (const slug of allDlSlugs) {
      const vids = getTopicVideos(slug);
      expect(vids.length).toBeGreaterThanOrEqual(1);
      for (const v of vids) {
        if (v.embeddable && v.url) {
          expect(extractYouTubeVideoId(v.url)).not.toBeNull();
        }
        if (v.externalUrl && v.externalUrl.includes("results?search_query=")) {
          expect(v.embeddable).toBe(false);
          expect(v.reviewStatus).toBe("pending_review");
        }
      }
    }
    const totalEntries = Object.values(DLMDA_VIDEOS_REGISTRY).flat().length;
    expect(totalEntries).toBe(34);
    expect(getTopicVideos("dl-m6-t1-health-monitoring-sensors").length).toBe(4);
  });

  it("validates all 36 MTIP discovery topics and 128 subtopic resources (164 search URLs)", () => {
    expect(MTIP_TOPIC_VIDEO_DISCOVERY.length).toBe(36);
    expect(MTIP_SUBTOPIC_RESOURCES.length).toBe(128);

    const allMtipSlugs = new Set(ALL_MODULES.flatMap((m) => m.topics.map((t) => t.slug)));
    expect(allMtipSlugs.size).toBe(36);

    const importIds = new Set<string>();
    for (const item of MTIP_TOPIC_VIDEO_DISCOVERY) {
      expect(allMtipSlugs.has(item.topicSlug)).toBe(true);
      expect(item.youtubeSearchUrl.startsWith("https://www.youtube.com/results?search_query=")).toBe(true);
      expect(item.reviewStatus).toBe("pending_review");
      expect(item.resourceType).toBe("youtube_search");
      expect(item.verifiedVideoUrl).toBeUndefined();
      expect(importIds.has(item.importId)).toBe(false);
      importIds.add(item.importId);

      const fetched = getMtipDiscoveryForTopic(item.topicSlug);
      expect(fetched?.importId).toBe(item.importId);
      const subtopics = getMtipSubtopicsForTopic(item.topicSlug);
      expect(subtopics.length).toBe(item.suggestedSubtopics.length);
    }

    for (const sub of MTIP_SUBTOPIC_RESOURCES) {
      expect(sub.youtubeSearchUrl.startsWith("https://www.youtube.com/results?search_query=")).toBe(true);
      expect(sub.reviewStatus).toBe("pending_review");
      expect(importIds.has(sub.resourceId)).toBe(false);
      importIds.add(sub.resourceId);
    }
    expect(importIds.size).toBe(164);
  });
});
