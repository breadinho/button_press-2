let variable = {};

async function loadVars() {
    try {
        const response = await fetch("./var.json");

        if (!response.ok) {
            throw new Error("Could not load var.json: " + response.status);
        }

        variable = await response.json();
        startGame();
    } catch (error) {
        console.error("Failed to load variables:", error);
    }
}

function startGame() {
    const counts = document.getElementById("count");

    function wait(seconds) {
        return new Promise(resolve => setTimeout(resolve, seconds * 1000));
    }

    // main
    counts.textContent = variable.count;

    document.getElementById("mainButton").onclick = function() {
        variable.count++;
        variable.count += variable.gloves;
        variable.count += variable.hands * 5;
        variable.count += variable.censors * 10;
        variable.count += variable.touchpads * 25;
        variable.count += variable.pulsepads * 50;
        variable.count += variable.forcepads * 100;
        variable.count += variable.censorpadpps * 250;

        counts.textContent = variable.count;
    };

    // clicker code
    document.getElementById("buyButton1").onclick = function() {
        if (variable.clickers >= variable.itemcap) {
            alert("max clickers reached!");
            return;
        }

        if (variable.count >= variable.clickercost) {
            variable.count -= variable.clickercost;
            variable.clickers++;
            variable.clickercost = Math.round(variable.clickercost * 1.25);

            if (variable.clickercost > variable.clickercostcap) {
                variable.clickercost = variable.clickercostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("clickers").textContent = variable.clickers;
            document.getElementById("clickercost").textContent = variable.clickercost;
        } else {
            alert("not enough clicks!");
        }
    };

    // clickers brain
    async function clickerLoop() {
        while (true) {
            variable.count += variable.clickers;
            counts.textContent = variable.count;
            await wait(1);
        }
    }

    clickerLoop();

    // glove code
    document.getElementById("buyButton2").onclick = function() {
        if (variable.gloves >= variable.itemcap) {
            alert("max gloves reached!");
            return;
        }

        if (variable.count >= variable.glovecost) {
            variable.count -= variable.glovecost;
            variable.gloves++;
            variable.glovecost = Math.round(variable.glovecost * 1.25);

            if (variable.glovecost > variable.glovecostcap) {
                variable.glovecost = variable.glovecostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("gloves").textContent = variable.gloves;
            document.getElementById("glovecost").textContent = variable.glovecost;
        } else {
            alert("not enough clicks!");
        }
    };

    // cursor code
    document.getElementById("buyButton3").onclick = function() {
        if (variable.cursors >= variable.itemcap) {
            alert("max cursors reached!");
            return;
        }

        if (variable.count >= variable.cursorcost) {
            variable.count -= variable.cursorcost;
            variable.cursors++;
            variable.cursorcost = Math.round(variable.cursorcost * 1.15);

            if (variable.cursorcost > variable.cursorcostcap) {
                variable.cursorcost = variable.cursorcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("cursorcost").textContent = variable.cursorcost;
            document.getElementById("cursors").textContent = variable.cursors;
        } else {
            alert("not enough clicks!");
        }
    };

    // cursor brain
    async function cursorLoop() {
        while (true) {
            variable.count += variable.cursors;
            counts.textContent = variable.count;
            await wait(0.2);
        }
    }

    cursorLoop();

    // hand code
    document.getElementById("buyButton4").onclick = function() {
        if (variable.hands >= variable.itemcap) {
            alert("max hands reached!");
            return;
        }

        if (variable.count >= variable.handcost) {
            variable.count -= variable.handcost;
            variable.hands++;
            variable.handcost = Math.round(variable.handcost * 1.25);

            if (variable.handcost > variable.handcostcap) {
                variable.handcost = variable.handcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("handcost").textContent = variable.handcost;
            document.getElementById("hands").textContent = variable.hands;
        } else {
            alert("not enough clicks!");
        }
    };

    // frost code
    document.getElementById("buyButton5").onclick = function() {
        if (variable.frost >= variable.itemcap) {
            alert("max frost reached!");
            return;
        }

        if (variable.count >= variable.frostcost) {
            variable.count -= variable.frostcost;
            variable.frost++;
            variable.frostcost = Math.round(variable.frostcost * 1.25);

            if (variable.frostcost > variable.frostcostcap) {
                variable.frostcost = variable.frostcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("frost").textContent = variable.frost;
            document.getElementById("frostcost").textContent = variable.frostcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // frost brain
    async function frostloop() {
        while (true) {
            variable.count += variable.frost * 5;
            counts.textContent = variable.count;
            await wait(1);
        }
    }

    frostloop();

    // finger code
    document.getElementById("buyButton6").onclick = function() {
        if (variable.fingers >= variable.itemcap) {
            alert("max fingers reached!");
            return;
        }

        if (variable.count >= variable.fingercost) {
            variable.count -= variable.fingercost;
            variable.fingers++;
            variable.fingercost = Math.round(variable.fingercost * 1.2);

            if (variable.fingercost > variable.fingercostcap) {
                variable.fingercost = variable.fingercostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("fingers").textContent = variable.fingers;
            document.getElementById("fingercost").textContent = variable.fingercost;
        } else {
            alert("not enough clicks!");
        }
    };

    // finger brain
    async function fingerloop() {
        while (true) {
            variable.count += variable.fingers * 10;
            counts.textContent = variable.count;
            await wait(1);
        }
    }

    fingerloop();

    // censor code
    document.getElementById("buyButton7").onclick = function() {
        if (variable.censors >= variable.itemcap) {
            alert("max censors reached!");
            return;
        }

        if (variable.count >= variable.censorcost) {
            variable.count -= variable.censorcost;
            variable.censors++;
            variable.censorcost = Math.round(variable.censorcost * 1.25);

            if (variable.censorcost > variable.censorcostcap) {
                variable.censorcost = variable.censorcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("censors").textContent = variable.censors;
            document.getElementById("censorcost").textContent = variable.censorcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // carpet code
    document.getElementById("buyButton8").onclick = function() {
        if (variable.carpets >= variable.itemcap) {
            alert("max carpets reached!");
            return;
        }

        if (variable.count >= variable.carpetcost) {
            variable.count -= variable.carpetcost;
            variable.carpets++;
            variable.carpetcost = Math.round(variable.carpetcost * 1.25);

            if (variable.carpetcost > variable.carpetcostcap) {
                variable.carpetcost = variable.carpetcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("carpets").textContent = variable.carpets;
            document.getElementById("carpetcost").textContent = variable.carpetcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // carpet brain
    async function carpetloop() {
        while (true) {
            variable.count += variable.carpets * 25;
            counts.textContent = variable.count;
            await wait(1);
        }
    }

    carpetloop();

    // touch pad code
    document.getElementById("buyButton9").onclick = function() {
        if (variable.touchpads >= variable.itemcap) {
            alert("max touch pads reached!");
            return;
        }

        if (variable.count >= variable.touchpadcost) {
            variable.count -= variable.touchpadcost;
            variable.touchpads++;
            variable.touchpadcost = Math.round(variable.touchpadcost * 1.2);

            if (variable.touchpadcost > variable.touchpadcostcap) {
                variable.touchpadcost = variable.touchpadcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("touchpads").textContent = variable.touchpads;
            document.getElementById("touchpadcost").textContent = variable.touchpadcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // pulsing pad code
    document.getElementById("buyButton10").onclick = function() {
        if (variable.pulsingpads >= variable.itemcap) {
            alert("max pulse pads reached!");
            return;
        }

        if (variable.count >= variable.pulsingpadcost) {
            variable.count -= variable.pulsingpadcost;
            variable.pulsingpads++;
            variable.pulsingpadcost = Math.round(variable.pulsingpadcost * 1.25);

            if (variable.pulsingpadcost > variable.pulsingpadcostcap) {
                variable.pulsingpadcost = variable.pulsingpadcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("pulsingpads").textContent = variable.pulsingpads;
            document.getElementById("pulsingpadcost").textContent = variable.pulsingpadcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // pulsing pad brain
    async function pulsingpadloop() {
        while (true) {
            variable.count += variable.pulsingpads * 50;
            counts.textContent = variable.count;
            await wait(1);
        }
    }

    pulsingpadloop();

    // pulse pad code
    document.getElementById("buyButton11").onclick = function() {
        if (variable.pulsepads >= variable.itemcap) {
            alert("max pulse pads reached!");
            return;
        }

        if (variable.count >= variable.pulsepadcost) {
            variable.count -= variable.pulsepadcost;
            variable.pulsepads++;
            variable.pulsepadcost = Math.round(variable.pulsepadcost * 1.175);

            if (variable.pulsepadcost > variable.pulsepadcostcap) {
                variable.pulsepadcost = variable.pulsepadcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("pulsepads").textContent = variable.pulsepads;
            document.getElementById("pulsepadcost").textContent = variable.pulsepadcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // lazer point code
    document.getElementById("buyButton12").onclick = function() {
        if (variable.lazerpoints >= variable.itemcap) {
            alert("max lazer points reached!");
            return;
        }

        if (variable.count >= variable.lazerpointcost) {
            variable.count -= variable.lazerpointcost;
            variable.lazerpoints++;
            variable.lazerpointcost = Math.round(variable.lazerpointcost * 1.15);

            if (variable.lazerpointcost > variable.lazerpointcostcap) {
                variable.lazerpointcost = variable.lazerpointcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("lazerpoints").textContent = variable.lazerpoints;
            document.getElementById("lazerpointcost").textContent = variable.lazerpointcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // lazer point brain
    async function LazerPointLoop() {
        while (true) {
            for (let i = 0; i < 12; i++) {
                variable.count += variable.lazerpoints * 12.5;
                counts.textContent = Math.round(variable.count);
                await wait(0.08);
            }

            await wait(0.54);
        }
    }

    LazerPointLoop();

    // force pad code
    document.getElementById("buyButton13").onclick = function() {
        if (variable.forcepads >= variable.itemcap) {
            alert("max forse pads reached!");
            return;
        }

        if (variable.count >= variable.forcepadcost) {
            variable.count -= variable.forcepadcost;
            variable.forcepads++;
            variable.forcepadcost = Math.round(variable.forcepadcost * 1.15);

            if (variable.forcepadcost > variable.forcepadcostcap) {
                variable.forcepadcost = variable.forcepadcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("forcepads").textContent = variable.forcepads;
            document.getElementById("forcepadcost").textContent = variable.forcepadcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // energy pad code
    document.getElementById("buyButton14").onclick = function() {
        if (variable.energypads >= variable.itemcap) {
            alert("max energy pads reached!");
            return;
        }

        if (variable.count >= variable.energypadcost) {
            variable.count -= variable.energypadcost;
            variable.energypads++;
            variable.energypadcost = Math.round(variable.energypadcost * 1.15);

            if (variable.energypadcost > variable.energypadcostcap) {
                variable.energypadcost = variable.energypadcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("energypads").textContent = variable.energypads;
            document.getElementById("energypadcost").textContent = variable.energypadcost;
        } else {
            alert("not enough clicks!");
        }
    };

    // energy pad brain
    async function EnergyPadLoop() {
        while (true) {
            variable.count += variable.energypads * (250 / 2);
            counts.textContent = Math.round(variable.count);
            await wait(0.5);
        }
    }

    EnergyPadLoop();

    // censor pad++ code
    document.getElementById("buyButton15").onclick = function() {
        if (variable.censorpadpps >= variable.itemcap) {
            alert("max censor pads++ reached!");
            return;
        }

        if (variable.count >= variable.censorpadppcost) {
            variable.count -= variable.censorpadppcost;
            variable.censorpadpps++;
            variable.censorpadppcost = Math.round(variable.censorpadppcost * 1.15);

            if (variable.censorpadppcost > variable.censorpadppcostcap) {
                variable.censorpadppcost = variable.censorpadppcostcap;
            }

            counts.textContent = variable.count;
            document.getElementById("censorpadpps").textContent = variable.censorpadpps;
            document.getElementById("censorpadppcost").textContent = variable.censorpadppcost;
        } else {
            alert("not enough clicks!");
        }
    };
}

loadVars();
