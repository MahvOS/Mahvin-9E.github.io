'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "aa1066d729fce2bb8798336cc1007bae",
".git/config": "9dbef6fd331f581ca6bf45a5be1ca829",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "824f4acea6203c61ce4a52c6f7925cef",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "f214d2a2454b915d24fb6451f4e2c189",
".git/logs/refs/heads/main": "317ef896d52efd10e7f2de41a2db4020",
".git/logs/refs/remotes/origin/main": "8fe5cf69a4dc707c7e0a2e1111ac769a",
".git/objects/05/dad3d8aa962b426171f7531d324d9171ce076c": "24e892c68d3ad1e014f25e22098bf77c",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/0d/c45b5a14de47cb675ebdd6d063b19260c18b36": "f4d51dccce30f0ebeba3f1cd0eca824a",
".git/objects/2e/9cbcbfed4da38a91031e8a38a3439468ff822f": "63e4ef5b01e927051a097e0f9a05b2fe",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/47/ba63c36ce632213462cb1f53f0729a3d0be28a": "a35d87c992fe19ea068c2c01f8914e49",
".git/objects/4a/2db9f11a4087dbc45e82b304238dd379a5856e": "cea24c9e26a86b863468cea7d3b92847",
".git/objects/4b/135ba2c445e52a84d9cee7f8e90347fa184775": "4f4c4ec8461fcf9335fe404c566634c1",
".git/objects/4b/dd98c84b838e69565fe2f58ee73a89bf6e8759": "08fb457eda30d21c735987d707bf7510",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/57/9d1f77dd51808f620a78550ebce6d94b8422b4": "329697fa90112bb534b8e57f6af6246b",
".git/objects/5f/07e8a9e6f0083ff32b42f3f3071e6b674617ed": "dba83f51ef2a598043cf7631504727ac",
".git/objects/5f/f4cbf99a067537efbdd5d5e2541b76606441bf": "abd4c2853900ca19bb7d75b147315710",
".git/objects/62/e41d7d5560b09a29fad88a19b86095c00583e9": "9fc68d77f96e6e6559a4cbbb24654e90",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/68/6c29a32e0066bbb01c55c0578163a37d0f8d1b": "24d40700d32560a9ea00e533d06403dd",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6c/b5beb23bb7c3e9e6cb0870e06b58140604351d": "08760481738d24c9b5bd322714d726ea",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/71/ecf8fc0c4f7f5e608ae3161e43d06e22ea0b25": "893a3474656c270357b408b07445f37c",
".git/objects/79/075a6e83d9ae96af0b901ea5fda81e61026427": "984186f07c75f87cb9fcfb33ee292fdd",
".git/objects/7b/ed465f7bc6e288f1237e0ac1e77d9c523723cb": "832ae763b3930771b0fdf5aa3e194f84",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/7d/6b72ba1a7a455639c93bdfd0497253b03dc65f": "11100622065b5d7197850934012cf881",
".git/objects/7e/3effcb63b5a92b1ffa5d49bca821dd010a94c7": "8f32582687ba85e3dcf31df87396b434",
".git/objects/82/9b674c2f516301f2f83092c6934377ccd75a51": "104124e42512ae5ff98ffb46489aecd2",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/8f/92ae2022f5143353f9d2aa516d8b250d07c789": "d8632e60babea2d6a0b4d6173920f5f8",
".git/objects/90/2c6234995c0c7b99a5faef7ce4d718a7f780eb": "748d1a2afae7e2f53252b174459abc7e",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/96/1da6712a716aef4e9acf82381e379d486d427d": "b0355f1fbb4577783f77ac7c95d028f2",
".git/objects/9e/0cfefc580f82b7099856411e91a2ff3bd35386": "5d4121e38eb3719fffdb329fc7726f90",
".git/objects/a5/74ab92b430807ed1314a2dc783c577e0196389": "256311c315f161c2db7a5a75aa52706f",
".git/objects/a5/cb415d8f4c804efa1de88b529b95bb7459b6b5": "2a5d5d3742ef7942bd0519addf464c4d",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/b0/d7fbec113e4d9d1ed14e7aaa1d1828989b0272": "02bab0d4d2ee9fb2348cb3adf229db8a",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/b9/a966f88c8b2adbd331ec24e68bcbcbaedfe7cc": "9f3ebc6016287da6aa353cd0c906dac5",
".git/objects/bd/f00ecfad682387b59bdea3196ca6138d24f18f": "c2bbd281a0011571ec954b264b8f80ae",
".git/objects/c3/5fa1a84f793749e5b3ec569748e8bdacaba590": "0ad422336e9c35bbac2cfc5ae972cd07",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/ce/c528f0fcb901e7c30064ff7a49e0cdd15c5702": "034bd4307a530d07e820b7e3e68ccc46",
".git/objects/d2/af564fe0b932471b39a3c399ff344f353c8568": "7a816b16747e066397aea602096c9dbe",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/ed/194cf70472f558a90345ee13f40889ad9d7747": "070cbba6540dcd84590bbceb507c9d5f",
".git/objects/ef/e26a8364453fbcad243213c5f3b1f5bf326fe1": "b4750c1e3d3d8abb959e9d0709a9425b",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f3/462ad3b91b78301d2a2c0a71a46f20943fb0a0": "b70ca16f89020f2a9602e540573db197",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/f8/29d3b4fc49389ec81dec558e4f70b8af0c71db": "57d5f66e2d8e976d37136e15344eb624",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/refs/heads/main": "bb87529607a618746b1193816450e268",
".git/refs/remotes/origin/main": "bb87529607a618746b1193816450e268",
"assets/AssetManifest.bin": "252de9ce9b939db376223b918d81c906",
"assets/AssetManifest.bin.json": "9b4f1635bf36a8f6ec00632ee4878d71",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "09a7122d0393fdf5eeb1948793c8fbf4",
"assets/lib/data/images/alakazam.png": "d9bc851b48770109ae0fbeeb56661f84",
"assets/lib/data/images/blastoise.png": "cd79065b8e6cd032deeede3e727239aa",
"assets/lib/data/images/bulbasaur.png": "ba7202bb8f8b50743809422efa6c0144",
"assets/lib/data/images/charizard.png": "521b2e6d546ed678dce3b565316709ae",
"assets/lib/data/images/dragonite.png": "a5fb5bd8f00970620e9d44ef2951e5a1",
"assets/lib/data/images/eevee.png": "5580e07ade60fb33a74a7c99ae59d730",
"assets/lib/data/images/flareon.png": "92b5450dc85d9995c77c9a85b986c5e3",
"assets/lib/data/images/gengar.png": "ab6fd0a6c03610d5d4ed03032933d488",
"assets/lib/data/images/greninja.png": "733f4536fddb29cf5efcc6958615f1ee",
"assets/lib/data/images/gyarados.png": "a0d4be5670282afb3ee5be779c4a6013",
"assets/lib/data/images/jolteon.png": "90e9e3190d949aae68e760612516bb75",
"assets/lib/data/images/lucario.png": "61cecab404a0c84ca609e3e05d321a17",
"assets/lib/data/images/machamp.png": "a39a16071d3394f9b7222bb2a61f1eef",
"assets/lib/data/images/pikachu.png": "69e9a38b0e5c777ed073be256aeccdfd",
"assets/lib/data/images/snorlax.png": "613c9f8a97faee899568ea43cc45c249",
"assets/lib/data/images/tyranitar.png": "73898069df5007be4749c67cc058c7fd",
"assets/lib/data/images/vaporeon.png": "09d921872d352fae4d27088457a3a3a9",
"assets/NOTICES": "99d3c2c3dd269b82154b5e1febe62eb0",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "c9750bf391c8441652eaf7d35ec7173c",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "670c220c05c70525f48be084c472518f",
"/": "670c220c05c70525f48be084c472518f",
"main.dart.js": "35245f9fe2bb106938fd373ec4daa0b4",
"manifest.json": "2a7bb4513456bdac859ebf59c3db9e36",
"version.json": "64de346efc7b15ab6a0995a274479b61"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
