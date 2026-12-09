export type OutfitFit = "women" | "men" | "any";

export type OutfitItem = {
  fit: OutfitFit;
  name: string;
  priceINR: number;
  src: string;
};

export const outfitCatalog: Record<"tops" | "bottoms" | "shoes", OutfitItem[]> = {
  "tops": [
    {
      "fit": "any",
      "name": "Corduroy jacket",
      "priceINR": 11700,
      "src": "/outfit-picker/xdPzBTPOlyAwNMuYx9p4OZoe2YM.webp"
    },
    {
      "fit": "any",
      "name": "Tailored blazer",
      "priceINR": 10800,
      "src": "/outfit-picker/kyCyzCebqycrO7ijocTIOgJaK0.webp"
    },
    {
      "fit": "men",
      "name": "Suede overshirt",
      "priceINR": 9900,
      "src": "/outfit-picker/JCzfwCzd2vc29cr1eNWQF1JyeY.webp"
    },
    {
      "fit": "women",
      "name": "Cashmere cardigan",
      "priceINR": 16200,
      "src": "/outfit-picker/ZGkX0kCJy00VR21miochPtJZl0.webp"
    },
    {
      "fit": "any",
      "name": "Nappa zip jacket",
      "priceINR": 10800,
      "src": "/outfit-picker/xGURVPw9k0NVvDsPcyYkFZimO9Y.webp"
    },
    {
      "fit": "any",
      "name": "Velvet blazer",
      "priceINR": 16200,
      "src": "/outfit-picker/56XcHUgSPjQk6eeOtuZBpFUOLo.webp"
    },
    {
      "fit": "women",
      "name": "Bouclé jacket",
      "priceINR": 10800,
      "src": "/outfit-picker/ecJYCFKzr5OXIBPq29RxaQOszfY.webp"
    },
    {
      "fit": "men",
      "name": "Double-breasted jacket",
      "priceINR": 11700,
      "src": "/outfit-picker/jTlpl4onUFoGlIAl8DHltxXSis.webp"
    },
    {
      "fit": "men",
      "name": "Knit polo",
      "priceINR": 10800,
      "src": "/outfit-picker/E3GxOBDRm5H9AbsAGYOEXXEvvM.webp"
    },
    {
      "fit": "any",
      "name": "Cable crewneck",
      "priceINR": 10800,
      "src": "/outfit-picker/GarSVUmYRcFWvHHR75ts4L1fKE.webp"
    },
    {
      "fit": "women",
      "name": "Silk bow blouse",
      "priceINR": 8600,
      "src": "/outfit-picker/GLnFxH8Vhvi9FBREGytBlmvJHc.webp"
    },
    {
      "fit": "men",
      "name": "Suede bomber",
      "priceINR": 10800,
      "src": "/outfit-picker/Q2tFF5v3bEls7XbBYKJSvM.webp"
    }
  ],
  "bottoms": [
    {
      "fit": "any",
      "name": "Wide wool trousers",
      "priceINR": 8100,
      "src": "/outfit-picker/TJsia5VG0GDOQESYUhqMOTJZYfY.webp"
    },
    {
      "fit": "any",
      "name": "Pleated trousers",
      "priceINR": 8800,
      "src": "/outfit-picker/aB0M91VYl9fvsLs72AnYo8UoGog.webp"
    },
    {
      "fit": "men",
      "name": "Flannel trousers",
      "priceINR": 6300,
      "src": "/outfit-picker/h6PK8hijaIEwUrkQJH8vvJvX8PI.webp"
    },
    {
      "fit": "any",
      "name": "Tuxedo trousers",
      "priceINR": 8800,
      "src": "/outfit-picker/rAdlNXYTG88V7SIEDDsYYosVSq4.webp"
    },
    {
      "fit": "men",
      "name": "Cuffed suit trousers",
      "priceINR": 6300,
      "src": "/outfit-picker/zqq2DHfzGPgRCNGkBj9w24yA5o.webp"
    },
    {
      "fit": "any",
      "name": "Fluid wide trousers",
      "priceINR": 9500,
      "src": "/outfit-picker/fw4KEaql1EZ4FkmgGhNrIwuWUeU.webp"
    },
    {
      "fit": "any",
      "name": "Pleated cream trousers",
      "priceINR": 7200,
      "src": "/outfit-picker/7kwybQd0cAlO1ABqHDTAEJwIun8.webp"
    },
    {
      "fit": "any",
      "name": "Ecru wide trousers",
      "priceINR": 7200,
      "src": "/outfit-picker/fETSgSpJRledYHqB8ERgCE0.webp"
    },
    {
      "fit": "women",
      "name": "Tweed mini skirt",
      "priceINR": 10800,
      "src": "/outfit-picker/TH23NQOUHHMfJEZZmR9vLvLhfYM.webp"
    },
    {
      "fit": "any",
      "name": "Silk wide trousers",
      "priceINR": 8100,
      "src": "/outfit-picker/Kl2g23gPjLqU4TuKqBqDJRdIA.webp"
    },
    {
      "fit": "women",
      "name": "Satin drawstring trousers",
      "priceINR": 8100,
      "src": "/outfit-picker/pqhjCUxE3cBYyWE3iPyAwsgNqk8.webp"
    },
    {
      "fit": "women",
      "name": "Pleated maxi skirt",
      "priceINR": 10800,
      "src": "/outfit-picker/yVrDFnBe6F9QNbXKzDUoM2TeicU.webp"
    },
    {
      "fit": "women",
      "name": "Cigarette trousers",
      "priceINR": 9500,
      "src": "/outfit-picker/wnyS7dawBofsuguSJ2H5lhGYfcQ.webp"
    }
  ],
  "shoes": [
    {
      "fit": "women",
      "name": "Ballet flat",
      "priceINR": 13100,
      "src": "/outfit-picker/OtWYv2rCLipJs5CRS93qIsA7IDU.webp"
    },
    {
      "fit": "women",
      "name": "Satin pump",
      "priceINR": 9500,
      "src": "/outfit-picker/Zz0zJBGiix21GMQTvtnTaofmbDw.webp"
    },
    {
      "fit": "women",
      "name": "Mary Jane flat",
      "priceINR": 8100,
      "src": "/outfit-picker/xckF2niD5qvuxEFO5ine2XwM78.webp"
    },
    {
      "fit": "any",
      "name": "Penny loafer",
      "priceINR": 10800,
      "src": "/outfit-picker/i4uDOrvJkX7RPna7euwLHugskCU.webp"
    },
    {
      "fit": "men",
      "name": "Chelsea boot",
      "priceINR": 13100,
      "src": "/outfit-picker/j6ZOQr3fKYNUmDy2K2fQXlj9Vs.webp"
    },
    {
      "fit": "women",
      "name": "Kitten slingback",
      "priceINR": 13100,
      "src": "/outfit-picker/DP1WtRfde9Tdz2vgYX8gFdqbA.webp"
    },
    {
      "fit": "men",
      "name": "Polished derby",
      "priceINR": 11700,
      "src": "/outfit-picker/O6Nnrj79qWSQDwpXixjbtKgc.webp"
    },
    {
      "fit": "women",
      "name": "Satin mule",
      "priceINR": 11700,
      "src": "/outfit-picker/2VJOMoNLWWlUggP7VPgiq0CUwjE.webp"
    },
    {
      "fit": "any",
      "name": "Tassel loafer",
      "priceINR": 9500,
      "src": "/outfit-picker/BcGGu7O0W4hVv9ZYHL3yEYJsZ8Y.webp"
    },
    {
      "fit": "any",
      "name": "Patent loafer",
      "priceINR": 8100,
      "src": "/outfit-picker/vbcePxXnuAfo5xArFgBhvSQWvcM.webp"
    },
    {
      "fit": "women",
      "name": "Strappy sandal",
      "priceINR": 11700,
      "src": "/outfit-picker/PWGSTm2XSsl8QaDVbb9zS1Zh8.webp"
    },
    {
      "fit": "women",
      "name": "Nude pump",
      "priceINR": 13100,
      "src": "/outfit-picker/DmZMPUmQZLnl2WBPT0iSjURNo.webp"
    },
    {
      "fit": "women",
      "name": "Bow ballet flat",
      "priceINR": 11700,
      "src": "/outfit-picker/8un1Y4ez4ATG339nhnANRq2F0MI.webp"
    },
    {
      "fit": "men",
      "name": "Suede chelsea",
      "priceINR": 9500,
      "src": "/outfit-picker/zxFVRHFG9RT0ZeBwMvUCnjj5EU.webp"
    },
    {
      "fit": "any",
      "name": "Burgundy loafer",
      "priceINR": 8100,
      "src": "/outfit-picker/K6QPl0jxT03KsitwbUdPjIKN4A.webp"
    },
    {
      "fit": "any",
      "name": "Suede loafer",
      "priceINR": 11700,
      "src": "/outfit-picker/QUf7dIUxBpBMyNA6QAwje1AHDGk.webp"
    },
    {
      "fit": "women",
      "name": "Satin slingback",
      "priceINR": 10800,
      "src": "/outfit-picker/aB6REojtvKGo4qS2JYqy62GIs.webp"
    }
  ]
};
