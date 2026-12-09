const photographs = [
  {
    title: "你的影子被路灯拉长",
    place: "北京 · 清华大学",
    date: "2026-12-06",
    description: "这是谁的影子呢",
    image: "https://i.postimg.cc/DZBwbddT/DSCF2049.jpg",
    original: "https://i.postimg.cc/DZBwbddT/DSCF2049.jpg",
    alt: "你的影子被路灯拉长"
  },
  {
    title: "雪中清华",
    place: "北京 · 清华大学",
    date: "2026-12-06",
    description: "清华学堂",
    image: "https://i.postimg.cc/HxBk744d/DSCF2041.jpg",
    original: "https://i.postimg.cc/HxBk744d/DSCF2041.jpg",
    alt: "雪中清华"
  },
  {
    title: "谁的爪子",
    place: "北京 · 同庆路",
    date: "2026-12-06",
    description: "在北京的初雪留下我的印记",
    image: "https://i.postimg.cc/W3243frv/DSCF2022.jpg",
    original: "https://i.postimg.cc/W3243frv/DSCF2022.jpg",
    alt: "爪子"
  },
  {
    title: "舒华布实",
    place: "北京 · 颐和园",
    date: "2026-12-06",
    description: "舒华布实，献替节文，绳墨以外，美材既斫，故能首尾圆合，条贯统序",
    image: "https://i.postimg.cc/wv6BvbJY/DSCF2013.jpg",
    original: "https://i.postimg.cc/wv6BvbJY/DSCF2013.jpg",
    alt: "舒华布实"
  },
  {
    title: "白色琴键",
    place: "北京 · 颐和园",
    date: "2026-12-06",
    description: "黑键去哪了",
    image: "https://i.postimg.cc/j5sj5kfk/DSCF1964.jpg",
    original: "https://i.postimg.cc/j5sj5kfk/DSCF1964.jpg",
    alt: "行与列"
  },
  {
    title: "檐下飘雪",
    place: "北京 · 颐和园",
    date: "2026-12-06",
    description: "定格雪花落下的瞬间",
    image: "https://i.postimg.cc/j5sj5kfg/DSCF1955.jpg",
    original: "https://i.postimg.cc/j5sj5kfg/DSCF1955.jpg",
    alt: "檐下飘雪"
  },
  {
    title: "《红与白》",
    place: "北京 · 颐和园",
    date: "2026-12-06",
    description: "红墙白雪，相映相衬",
    image: "https://i.postimg.cc/25d6Cf1v/DSCF1935.jpg",
    original: "https://i.postimg.cc/25d6Cf1v/DSCF1935.jpg",
    alt: "《红与白》"
  },
  {
    title: "我们是冠...季军！",
    place: "北京 · 北京邮电大学",
    date: "2026-11-30",
    description: "信通院院赛加油",
    image: "https://i.postimg.cc/FzH1PnsL/DSC08631.jpg",
    original: "https://i.postimg.cc/FzH1PnsL/DSC08631.jpg",
    alt: "季军"
  },
  {
    title: "王子与公主",
    place: "北京 · 五道营胡同",
    date: "2026-11-06",
    description: "My Princess",
    image: "https://i.postimg.cc/YqyLPkFQ/2026-1106-22105400-1793977689122edit.jpg",
    original: "https://i.postimg.cc/YqyLPkFQ/2026-1106-22105400-1793977689122edit.jpg",
    alt: "My Princess"
  },
  {
    title: "大侦探皮卡丘",
    place: "北京 · 五道营胡同",
    date: "2026-11-06",
    description: "皮卡皮卡",
    image: "https://i.postimg.cc/PrFv7hDL/2026-1106-22080400-1793977672623edit.jpg",
    original: "https://i.postimg.cc/PrFv7hDL/2026-1106-22080400-1793977672623edit.jpg",
    alt: "皮卡"
  },
  {
    title: "印象",
    place: "北京 · 五道营胡同",
    date: "2026-11-06",
    description: "MUSIC",
    image: "https://i.postimg.cc/xTFNZYmf/2026-1106-21541100-1793977664032edit.jpg",
    original: "https://i.postimg.cc/xTFNZYmf/2026-1106-21541100-1793977664032edit.jpg",
    alt: "music"
  },
  {
    title: "花满枝",
    place: "北京 · 五道营胡同",
    date: "2026-11-06",
    description: "在热闹的胡同里静静的开",
    image: "https://i.postimg.cc/fTgSPZds/2026-1106-21405600-1793977622107edit.jpg",
    original: "https://i.postimg.cc/fTgSPZds/2026-1106-21405600-1793977622107edit.jpg",
    alt: "花满枝"
  },
  {
    title: "星眠兔",
    place: "北京 · 海淀公园",
    date: "2026-11-06",
    description: "一只可爱兔叽",
    image: "https://i.postimg.cc/Y2RW1QqY/2026-1106-16275200-1793956762698edit.jpg",
    original: "https://i.postimg.cc/Y2RW1QqY/2026-1106-16275200-1793956762698edit.jpg",
    alt: "小兔"
  },
  {
    title: "鬼笑石",
    place: "北京 · 鬼笑石",
    date: "2026-11-05",
    description: "手持长曝光，燃尽了",
    image: "https://i.postimg.cc/Pfywm1rC/2026-1105-17450300-1793876922860edit.jpg",
    original: "https://i.postimg.cc/Pfywm1rC/2026-1105-17450300-1793876922860edit.jpg",
    alt: "鬼笑石"
  },
  {
    title: "首钢塔楼",
    place: "北京 · 首钢园",
    date: "2026-10-31",
    description: "这里还是首钢园？",
    image: "https://i.postimg.cc/zv7Kvg37/DSCF1433.jpg",
    original: "https://i.postimg.cc/zv7Kvg37/DSCF1433.jpg",
    alt: "首钢"
  },
  {
    title: "捡起一片秋天",
    place: "北京 · 首钢园",
    date: "2026-10-31",
    description: "人类幼崽",
    image: "https://i.postimg.cc/T1fnT92y/DSCF1420.jpg",
    original: "https://i.postimg.cc/T1fnT92y/DSCF1420.jpg",
    alt: "人类幼崽"
  },
  {
    title: "倾泻而下的浪漫",
    place: "北京 · 首钢园",
    date: "2026-10-31",
    description: "什么时候能收到这么一捧花呢？",
    image: "https://i.postimg.cc/QdtkB0QV/DSCF1410.jpg",
    original: "https://i.postimg.cc/QdtkB0QV/DSCF1410.jpg",
    alt: "一捧花"
  },
  {
    title: "等到秋叶终于金黄",
    place: "北京 · 故宫",
    date: "2026-10-29",
    description: "故宫黄叶",
    image: "https://i.postimg.cc/MThr5gYR/DSCF0956.jpg",
    original: "https://i.postimg.cc/MThr5gYR/DSCF0956.jpg",
    alt: "故宫黄叶"
  },
  {
    title: "红墙上的傻咕咕",
    place: "北京 · 景山公园",
    date: "2026-10-24",
    description: "咕咕咕",
    image: "https://i.postimg.cc/nVXJkJnP/DSCF0921.jpg",
    original: "https://i.postimg.cc/nVXJkJnP/DSCF0921.jpg",
    alt: "咕咕咕"
  },
  {
    title: "龙纹威威",
    place: "北京 · 景山公园",
    date: "2026-10-24",
    description: "寿皇殿",
    image: "https://i.postimg.cc/tRsj5j9r/DSCF0904.jpg",
    original: "https://i.postimg.cc/tRsj5j9r/DSCF0904.jpg",
    alt: "寿皇殿"
  },
  {
    title: "秋日角楼",
    place: "北京 · 故宫角楼",
    date: "2026-10-24",
    description: "秋天了还那么绿？",
    image: "https://i.postimg.cc/yxMnh97Y/DSCF0838.jpg",
    original: "https://i.postimg.cc/yxMnh97Y/DSCF0838.jpg",
    alt: "角楼"
  },
  {
    title: "秋色正浓",
    place: "北京 · 五四大街",
    date: "2026-10-24",
    description: "五四大街叶子黄了，人也多了",
    image: "https://i.postimg.cc/kG0wN87M/DSCF0829.jpg",
    original: "https://i.postimg.cc/kG0wN87M/DSCF0829.jpg",
    alt: "五四大街叶子黄了"
  },
  {
    title: "一只橘喵",
    place: "北京 · 奥林匹克森林公园",
    date: "2026-10-23",
    description: "喵喵喵",
    image: "https://i.postimg.cc/8z8nL8CL/DSCF0779.jpg",
    original: "https://i.postimg.cc/8z8nL8CL/DSCF0779.jpg",
    alt: "喵喵喵"
  },
  {
    title: "快乐小狗",
    place: "北京 · 明十三陵",
    date: "2026-10-18",
    description: "太阳正汪",
    image: "https://i.postimg.cc/C1Yg7BLH/DSCF0737.jpg",
    original: "https://i.postimg.cc/C1Yg7BLH/DSCF0737.jpg",
    alt: "快乐小狗"
  },
  {
    title: "花儿与湖",
    place: "北京 · 明十三陵",
    date: "2026-10-18",
    description: "我一支独开",
    image: "https://i.postimg.cc/ydBHjgYF/DSCF0722.jpg",
    original: "https://i.postimg.cc/ydBHjgYF/DSCF0722.jpg",
    alt: "花儿与湖"
  },
  {
    title: "叠高高",
    place: "北京 · 明十三陵",
    date: "2026-10-18",
    description: "站得高看得远",
    image: "https://i.postimg.cc/85DS4JPJ/DSCF0699.jpg",
    original: "https://i.postimg.cc/85DS4JPJ/DSCF0699.jpg",
    alt: "小朋友叠高高"
  },
  {
    title: "两只小...熊猫？",
    place: "北京 · 明十三陵",
    date: "2026-10-18",
    description: "你是熊猫，我也是熊猫",
    image: "https://i.postimg.cc/vBMshgHT/DSCF0684.jpg",
    original: "https://i.postimg.cc/vBMshgHT/DSCF0684.jpg",
    alt: "两名身穿熊猫毛绒外套的人面对面站在白砖墙建筑前的阳光下"
  },
  {
    title: "排排坐",
    place: "北京 · 明十三陵",
    date: "2026-10-18",
    description: "一列脊兽沿檐角排开，静守岁月",
    image: "https://i.postimg.cc/k49ms6XD/DSCF0682.jpg",
    original: "https://i.postimg.cc/k49ms6XD/DSCF0682.jpg",
    alt: "古建筑檐角排列的琉璃脊兽、瓦当与斗拱，背景为澄澈蓝天"
  },
  {
    title: "喵，喵喵？",
    place: "北京 · 什刹海",
    date: "2026-10-14",
    description: "喵是否也厌倦了闹市呢",
    image: "https://i.postimg.cc/MGd9R71L/DSCF0664.jpg",
    original: "https://i.postimg.cc/MGd9R71L/DSCF0664.jpg",
    alt: "喵"
  },
  {
    title: "暖灯",
    place: "北京 · 什刹海",
    date: "2026-10-14",
    description: "一盏暖灯，照亮你我",
    image: "https://i.postimg.cc/ZqVw386V/DSCF0649.jpg",
    original: "https://i.postimg.cc/ZqVw386V/DSCF0649.jpg",
    alt: "一盏暖灯"
  },
  {
    title: "画画画",
    place: "北京 · 什刹海",
    date: "2026-10-14",
    description: "晚风很轻，把墨渍轻轻吹干",
    image: "https://i.postimg.cc/FKDTcy0x/DSCF0648.jpg",
    original: "https://i.postimg.cc/FKDTcy0x/DSCF0648.jpg",
    alt: "什刹海"
  },
  {
    title: "夜色穿梭",
    place: "北京 · 京张铁路遗址公园",
    date: "2026-10-14",
    description: "安静的夜晚，地铁呼啸而过",
    image: "https://i.postimg.cc/FzR53FfP/DSCF0604.jpg",
    original: "https://i.postimg.cc/FzR53FfP/DSCF0604.jpg",
    alt: "地铁"
  }
];

photographs.sort((first, second) => second.date.localeCompare(first.date));

const gallery = document.querySelector("#gallery");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const downloadLink = document.querySelector("#download-link");
const downloadNote = document.querySelector("#download-note");
const contactDialog = document.querySelector("#contact-dialog");
const contactTrigger = document.querySelector("#contact-trigger");
const footerContactTrigger = document.querySelector("#footer-contact-trigger");
let activeIndex = 0;

function formatDate(date) {
  return date.replaceAll("-", ".");
}

function formatMonthDay(date) {
  return date.slice(5).replace("-", ".");
}

function getPreviewUrl(imageUrl) {
  const url = new URL(imageUrl);
  if (url.hostname !== "images.unsplash.com") return imageUrl;

  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("w", "1100");
  url.searchParams.set("q", "70");
  return url.toString();
}

gallery.innerHTML = photographs.map((photo, index) => `
  <article class="photo-card">
    <button class="photo-trigger" type="button" data-index="${index}" aria-label="放大查看：${photo.title}，${formatDate(photo.date)}">
      <img src="${getPreviewUrl(photo.image)}" alt="${photo.alt}" loading="lazy" />
    </button>
    <div class="photo-info">
      <h3 class="photo-title">${photo.title}</h3>
      <div class="photo-date-group">
        <time class="photo-date" datetime="${photo.date}">${formatMonthDay(photo.date)}</time>
        <span class="photo-year">${photo.date.slice(0, 4)}</span>
      </div>
    </div>
    <div class="photo-meta"><span>${photo.place}</span></div>
    <span class="photo-preview">${photo.description}</span>
  </article>
`).join("");

document.querySelector("#work-count").textContent = String(photographs.length).padStart(2, "0");

function openContactDialog() {
  contactDialog.showModal();
  document.body.classList.add("dialog-open");
}

contactTrigger.addEventListener("click", openContactDialog);
footerContactTrigger.addEventListener("click", openContactDialog);

contactDialog.querySelector(".contact-close").addEventListener("click", () => contactDialog.close());
contactDialog.addEventListener("click", (event) => {
  if (event.target === contactDialog) contactDialog.close();
});
contactDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

function showPhoto(index) {
  activeIndex = (index + photographs.length) % photographs.length;
  const photo = photographs[activeIndex];
  lightboxImage.classList.add("is-loading");
  lightboxImage.src = photo.original;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = `${photo.title}　·　${photo.place}　·　${formatDate(photo.date)}`;
  downloadLink.href = photo.original;
  downloadLink.download = `${photo.date}-${photo.title}.jpg`;
  downloadNote.textContent = "";
}

gallery.addEventListener("click", (event) => {
  const trigger = event.target.closest(".photo-trigger");
  if (!trigger) return;
  showPhoto(Number(trigger.dataset.index));
  lightbox.showModal();
  document.body.classList.add("dialog-open");
});

lightboxImage.addEventListener("load", () => lightboxImage.classList.remove("is-loading"));
lightboxImage.addEventListener("error", () => {
  lightboxImage.classList.remove("is-loading");
  downloadNote.textContent = "图片暂时无法载入，请稍后再试。";
});

function closeLightbox() {
  lightbox.close();
  document.body.classList.remove("dialog-open");
}

lightbox.querySelector(".close-button").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-previous").addEventListener("click", () => showPhoto(activeIndex - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(activeIndex + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener("close", () => document.body.classList.remove("dialog-open"));

downloadLink.addEventListener("click", async (event) => {
  event.preventDefault();
  const photo = photographs[activeIndex];
  const fallbackWindow = window.open("about:blank", "_blank");
  try {
    const response = await fetch(photo.original, { mode: "cors" });
    if (!response.ok) throw new Error("Image request failed");
    const imageBlob = await response.blob();
    const temporaryUrl = URL.createObjectURL(imageBlob);
    const temporaryLink = document.createElement("a");
    temporaryLink.href = temporaryUrl;
    temporaryLink.download = `${photo.date}-${photo.title}.jpg`;
    temporaryLink.click();
    window.setTimeout(() => URL.revokeObjectURL(temporaryUrl), 1000);
    fallbackWindow?.close();
    downloadNote.textContent = "原图下载已开始。";
  } catch {
    downloadNote.textContent = "图片源暂不支持直接下载，请在新标签页打开原图并保存。";
    if (fallbackWindow) {
      fallbackWindow.location.href = photo.original;
    } else {
      window.location.assign(photo.original);
    }
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
  if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
});
