   // var
  // main
  var count = 0;
  const itemcap = 100;
  const counts = document.getElementById("count");
  // clicker
  let clickers = 0;
  var clickercost = 15;
  const clickercostcap = 1500;
  // glove
  let gloves = 0;
  var glovecost = 40;
  const glovecostcap = 4000;
  // cursor
  let cursors = 0;
  var cursorcost = 80;
  const cursorcostcap = 8000;
  // hand
  let hands = 0;
  var handcost = 175;
  const handcostcap = 12500;
  // frost
  let frost = 0;
  var frostcost = 125;
  const frostcostcap = 12500;
  // finger
  let fingers = 0;
  var fingercost = 250;
  const fingercostcap = 25000;
  // censor
  let censors = 0;
  var censorcost = 750;
  const censorcostcap = 75000;
  // carpet
  let carpets = 0;
  var carpetcost = 1500;
  const carpetcostcap = 150000;
  // touch pad
  let touchpads = 0;
  var touchpadcost = 3750;
  const touchpadcostcap = 375000;
  // pulsing pad
  let pulsingpads = 0;
  var pulsingpadcost = 7500;
  const pulsingpadcostcap = 750000;
  // pulse pad
  let pulsepads = 0;
  var pulsepadcost = 20000;
  const pulsepadcostcap = 2000000;
  // lazer point
  let lazerpoints = 0;
  var lazerpointcost = 35000;
  const lazerpointcostcap = 3500000;
  // force pad
  let forcepads = 0;
  var forcepadcost = 75000;
  const forcepadcostcap = 7500000;
  // energy pad
  let energypads = 0;
  var energypadcost = 125000;
  const energypadcostcap = 12500000;
  // sensor pad++
  let censorpadpps = 0;
  var censorpadppcost = 275000;
  const censorpadppcostcap = 27500000;
  

  function wait(seconds) {
    return new Promise(resolve => setTimeout(resolve, seconds * 1000));
  }

  // main
  counts.textContent = count;
  document.getElementById("mainButton").onclick = function() {
    count++;
    count += gloves; // glove brain
    count += hands * 5; // hand brain
    count += censors * 10; // censor brain
    count += touchpads * 25; // touch pad brain
    count += pulsepads * 50; // pulse pad brain
    count += forcepads * 100; // force pad brain
    count += censorpadpps * 250; // censor pad++ brain
    counts.textContent = count;
  };

  // clicker code
  document.getElementById("buyButton1").onclick = function() {
    if (clickers >= itemcap) {
      alert("max clickers reached!");
      return;
    }
    if (count >= clickercost) {
      count -= clickercost;
      clickers++;
      clickercost = Math.round(clickercost * 1.25);

      // clicker cost cap
      if (clickercost > clickercostcap) {
        clickercost = clickercostcap;
      }

      counts.textContent = count;
      document.getElementById("clickers").textContent = clickers;
      document.getElementById("clickercost").textContent = clickercost;
    } else {
      alert("not enough clicks!");
    }
  };

  // clickers brain
  async function clickerLoop() {
    while (true) {
      count += clickers;
      counts.textContent = count;
      await wait(1);
    }
  }

  clickerLoop();

  // glove code
  document.getElementById("buyButton2").onclick = function() {
    if (gloves >= itemcap) {
      alert("max gloves reached!");
      return;
    }

    if (count >= glovecost) {
      count -= glovecost;
      gloves++;
      glovecost = Math.round(glovecost * 1.25);

      // glove cost cap
      if (glovecost > glovecostcap) {
        glovecost = glovecostcap;
      }

      counts.textContent = count;
      document.getElementById("gloves").textContent = gloves;
      document.getElementById("glovecost").textContent = glovecost;
    } else {
      alert("not enough clicks!");
    }
  };

  // cursor code
  document.getElementById("buyButton3").onclick = function() {
    if (cursors >= itemcap) {
      alert("max cursors reached!");
      return;
    }

    if (count >= cursorcost) {
      count -= cursorcost;
      cursors++;
      cursorcost = Math.round(cursorcost * 1.15);

      // cursor cost cap
      if (cursorcost > cursorcostcap) {
        cursorcost = cursorcostcap;
      }

      counts.textContent = count;
      document.getElementById("cursorcost").textContent = cursorcost;
      document.getElementById("cursors").textContent = cursors;
    } else {
      alert("not enough clicks!");
    }
  };

  // cursor brain
  async function cursorLoop() {
    while (true) {
      count += cursors;
      counts.textContent = count;
      await wait(0.2);
    };
  };

  cursorLoop();

  // hand code
  document.getElementById("buyButton4").onclick = function() {
    if (hands >= itemcap) {
      alert("max hands reached!");
      return;
    }

    if (count >= handcost) {
      count -= handcost;
      hands++;
      handcost = Math.round(handcost * 1.25);

      // hand cost cap
      if (handcost > handcostcap) {
        handcost = handcostcap;
      }

      counts.textContent = count;
      document.getElementById("handcost").textContent = handcost;
      document.getElementById("hands").textContent = hands;
    } else {
      alert("not enough clicks!");
    }
  };

  // frost code
  document.getElementById("buyButton5").onclick = function() {
    if (frost >= itemcap) {
      alert("max frost reached!");
      return;
    }

    if (count >= frostcost) {
      count -= frostcost;
      frost++;
      frostcost = Math.round(frostcost * 1.25);

      // frost cost cap
      if (frostcost > frostcostcap) {
        frostcost = frostcostcap;
      }

      counts.textContent = count;
      document.getElementById("frost").textContent = frost;
      document.getElementById("frostcost").textContent = frostcost;
    } else {
      alert("not enough clicks!");
    }
  };

  // frost brain
  async function frostloop() {
    while (true) {
      count += frost * 5;
      counts.textContent = count;
      await wait(1);
    };
  };

  frostloop();
  
  document.getElementById("buyButton6").onclick = function() {
    if (fingers >= itemcap) {
      alert("max fingers reached!");
      return;
    };
    
    if (count >= fingercost) {
      count -= fingercost;
      fingers++
      fingercost = Math.round(fingercost * 1.2);
    
      if (fingercost > fingercostcap) {
        fingercost = fingercostcap;
      };
      
      counts.textContent = count;
      document.getElementById("fingers").textContent = fingers;
      document.getElementById("fingercost").textContent = fingercost;
    } else {
      alert("not enough clicks!");
    };
  };
  
  async function fingerloop() {
    while (true) {
      count += fingers * 10;
      counts.textContent = count;
      await wait(1);
    };
  };
  
  fingerloop();
  
  document.getElementById("buyButton7").onclick = function() {
    if (censors >= itemcap) {
      alert("max censors reached!");
      return;
    };
    
    if (count >= censorcost) {
      count -= censorcost;
      censors++
      censorcost = Math.round(censorcost * 1.25)
      
      if (censorcost > censorcostcap) {
        censorcost = censorcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("censors").textContent = censors;
      document.getElementById("censorcost").textContent = censorcost;
    } else {
      alert("not enough clicks!");
    };
  };
  
  document.getElementById("buyButton8").onclick = function() {
    if (carpets >= itemcap) {
      alert("max carpets reached!");
      return;
    };
    
    if (count >= carpetcost) {
      count -= carpetcost;
      carpets++
      carpetcost = Math.round(carpetcost * 1.25);
      
      if (carpetcost > carpetcostcap) {
        carpetcost = carpetcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("carpets").textContent = carpets;
      document.getElementById("carpetcost").textContent = carpetcost;
    } else {
      alert("not enough clicks!");
    };
  };
  
  async function carpetloop() {
    while (true) {
      count += carpets * 25;
      counts.textContent = count;
      await wait(1);
    };
  };
  
  carpetloop();
  
  document.getElementById("buyButton9").onclick = function() {
    if (touchpads >= itemcap) {
      alert("max touch pads reached!");
      return;
    };
    
    if (count >= touchpadcost) {
      count -= touchpadcost;
      touchpads++
      touchpadcost = Math.round(touchpadcost * 1.2);
      
      if (touchpadcost > touchpadcostcap) {
        touchpadcost = touchpadcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("touchpads").textContent = touchpads;
      document.getElementById("touchpadcost").textContent = touchpadcost;
    } else {
      alert("not enough clicks!");
    };
  };
  
  document.getElementById("buyButton10").onclick = function() {
    if (pulsingpads >= itemcap) {
      alert("max pulse pads reached!");
      return;
    };
    
    if (count >= pulsingpadcost) {
      count -= pulsingpadcost;
      pulsingpads++
      pulsingpadcost = Math.round(pulsingpadcost * 1.25);
      
      if (pulsingpadcost > pulsingpadcostcap) {
        pulsingpadcost = pulsingpadcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("pulsingpads").textContent = pulsingpads;
      document.getElementById("pulsingpadcost").textContent = pulsingpadcost;
    } else {
      alert("not enough clicks!");
    };
  };
  
  async function pulsingpadloop() {
    while (true) {
      count += pulsingpads * 50;
      counts.textContent = count;
      await wait(1);
    };
  };
  
  pulsingpadloop();
  
  document.getElementById("buyButton11").onclick = function() {
    if (pulsepads >= itemcap) {
      alert("max pulse pads reached!");
      return;
    };
    
    if (count >= pulsepadcost) {
      count -= pulsepadcost;
      pulsepads++
      pulsepadcost = Math.round(pulsepadcost * 1.175);
      
      if (pulsepadcost > pulsepadcostcap) {
        pulsepadcost = pulsepadcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("pulsepads").textContent = pulsepads;
      document.getElementById("pulsepadcost").textContent = pulsepadcost;
    } else {
      alert("not enough clicks!");
    };
  };

  document.getElementById("buyButton12").onclick = function() {
    if (lazerpoints >= itemcap) {
      alert("max lazer points reached!");
      return;
    };
    
    if (count >= lazerpointcost) {
      count -= lazerpointcost;
      lazerpoints++
      lazerpointcost = Math.round(lazerpointcost * 1.15);
      
      if (lazerpointcost > lazerpointcostcap) {
        lazerpointcost = lazerpointcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("lazerpoints").textContent = lazerpoints;
      document.getElementById("lazerpointcost").textContent = lazerpointcost;
    } else {
      alert("not enough clicks!");
    };
  };

  async function LazerPointLoop() {
    while (true) {
      for (let i = 0; i < 12; i++) {
        count += lazerpoints * 12.5;
        counts.textContent = Math.round(count);
        await wait(0.08);
      };
      await wait(0.54);
    };
  };

  LazerPointLoop();

  document.getElementById("buyButton13").onclick = function() {
    if (forcepads >= itemcap) {
      alert("max forse pads reached!");
      return;
    };
    
    if (count >= forcepadcost) {
      count -= forcepadcost;
      forcepads++
      forcepadcost = Math.round(forcepadcost * 1.15);
      
      if (forcepadcost > forcepadcostcap) {
        forcepadcost = forcepadcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("forcepads").textContent = forcepads;
      document.getElementById("forcepadcost").textContent = forcepadcost;
    } else {
      alert("not enough clicks!");
    };
  };

  document.getElementById("buyButton14").onclick = function() {
    if (energypads >= itemcap) {
      alert("max energy pads reached!");
      return;
    };
    
    if (count >= energypadcost) {
      count -= energypadcost;
      energypads++
      energypadcost = Math.round(energypadcost * 1.15);
      
      if (energypadcost > energypadcostcap) {
        energypadcost = energypadcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("energypads").textContent = energypads;
      document.getElementById("energypadcost").textContent = energypadcost;
    } else {
      alert("not enough clicks!");
    };
  };

  async function EnergyPadLoop() {
    while (true) {
        count += energypads * (250 / 2);
        counts.textContent = Math.round(count);
        await wait(0.5);
    };
  };

  EnergyPadLoop();

  document.getElementById("buyButton15").onclick = function() {
    if (censorpadpps >= itemcap) {
      alert("max censor pads++ reached!");
      return;
    };
    
    if (count >= censorpadppcost) {
      count -= censorpadppcost;
      censorpadpps++
      censorpadppcost = Math.round(censorpadppcost * 1.15);
      
      if (censorpadppcost > censorpadppcostcap) {
        censorpadppcost = censorpadppcostcap;
      };
      
      counts.textContent = count;
      document.getElementById("censorpadpps").textContent = censorpadpps;
      document.getElementById("censorpadppcost").textContent = censorpadppcost;
    } else {
      alert("not enough clicks!");
    };
  };
