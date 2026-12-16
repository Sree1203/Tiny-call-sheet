const scenes =
    JSON.parse(
        localStorage.getItem("scenes")
    ) || [];

const addSceneBtn = document.getElementById("addSceneBtn");
const clearAllBtn =
    document.getElementById("clearAllBtn");
const sceneList = document.getElementById("sceneList");

document.getElementById("shootDate").value =
    localStorage.getItem("shootDate") || "";

document.getElementById("location").value =
    localStorage.getItem("location") || "";

document.getElementById("generalCallTime").value =
    localStorage.getItem("generalCallTime") || "";

addSceneBtn.addEventListener("click", () => {

    const sceneNumber =
        document.getElementById("sceneNumber").value;

    const sceneDescription =
        document.getElementById("sceneDescription").value;

    const sceneTime =
        document.getElementById("sceneTime").value;

    const castName =
        document.getElementById("castName").value;

    const characterName =
        document.getElementById("characterName").value;

    const castCallTime =
        document.getElementById("castCallTime").value;

    const scene = {
        number: sceneNumber,
        description: sceneDescription,
        time: sceneTime,

        cast: {
            name: castName,
            character: characterName,
            callTime: castCallTime
        }
    };

    scenes.push(scene);

    localStorage.setItem(
        "scenes",
        JSON.stringify(scenes)
    );

    localStorage.setItem(
        "shootDate",
        document.getElementById("shootDate").value
    );

    localStorage.setItem(
        "location",
        document.getElementById("location").value
    );

    localStorage.setItem(
        "generalCallTime",
        document.getElementById("generalCallTime").value
    );

    renderScenes();

    document.getElementById("sceneNumber").value = "";

    document.getElementById("sceneDescription").value = "";

    document.getElementById("sceneTime").value = "";

    document.getElementById("castName").value = "";

    document.getElementById("characterName").value = "";

    document.getElementById("castCallTime").value = "";

});

function renderScenes() {

    sceneList.innerHTML = "";

    const shootDate =
        document.getElementById("shootDate").value;

    const location =
        document.getElementById("location").value;

    const generalCallTime =
        document.getElementById("generalCallTime").value;

    sceneList.innerHTML = `
        <h2>🎬<u>Production Call Sheet</h2></u>

        <p>
            <strong>Date:</strong>
            ${shootDate}
        </p>

        <p>
            <strong>Location:</strong>
            ${location}
        </p>

        <p>
            <strong>General Call Time:</strong>
            ${generalCallTime}
        </p>

        <hr>
    `;

    scenes.sort((a, b) => {

        if (a.time < b.time) return -1;

        if (a.time > b.time) return 1;

        return 0;

    });

    scenes.forEach((scene, index) => {

        const newScene =
            document.createElement("div");

        newScene.innerHTML = `
            <div class="scene-header">
                <h3>🎬<u>Scene ${scene.number}</h3></u>

                <button
                    class="delete-btn"
                    onclick="deleteScene(${index})">

                    Delete
                </button>
            </div>
            <p>
                <strong>📝 Description:</strong>
                ${scene.description}
            </p>

            <p>
                <strong>🕒 Scene Time:</strong>
                ${scene.time}
            </p>

            <p>
                <strong>🎭 Cast:</strong>
                ${scene.cast.name}
                (${scene.cast.character})
            </p>

            <p>
               <strong>⏰ Call Time:</strong>
                ${scene.cast.callTime}
            </p>
        `;
        

        sceneList.appendChild(newScene);

    });
   

}
renderScenes();

function deleteScene(index){

    scenes.splice(index, 1);

    localStorage.setItem(
        "scenes",
        JSON.stringify(scenes)
    );

    renderScenes();

}

clearAllBtn.addEventListener("click", () => {

    localStorage.clear();

    scenes.length = 0;

    renderScenes();

});
