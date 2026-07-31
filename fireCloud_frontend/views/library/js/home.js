const openUploadButton =
        document.getElementById("openUploadModal");

    const uploadModal =
        document.getElementById("uploadModal");

    const closeUploadButton =
        document.getElementById("closeUploadModal");

    const cancelUploadButton =
        document.getElementById("cancelUpload");

    const uploadForm =
        document.getElementById("uploadForm");

    const fileInput =
        document.getElementById("fileInput");

    const selectedFile =
        document.getElementById("selectedFile");

    function openUploadModal() {
        uploadModal.classList.add("open");

        setTimeout(() => {
            fileInput.focus();
        }, 100);
    }

    function closeUploadModal() {
        uploadModal.classList.remove("open");

        uploadForm.reset();
        selectedFile.textContent = "";
    }

    openUploadButton.addEventListener(
        "click",
        openUploadModal
    );

    closeUploadButton.addEventListener(
        "click",
        closeUploadModal
    );

    cancelUploadButton.addEventListener(
        "click",
        closeUploadModal
    );

    uploadModal.addEventListener("click", (event) => {
        if (event.target === uploadModal) {
            closeUploadModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            uploadModal.classList.contains("open")
        ) {
            closeUploadModal();
        }
    });

    fileInput.addEventListener("change", () => {
        const file = fileInput.files[0];

        selectedFile.textContent =
            file ? file.name : "";
    });

    uploadForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const file = fileInput.files[0];

        if (!file) {
            selectedFile.textContent =
                "Please select a file.";
            return;
        }else{
            selectedFile.textContent = `${file.name} is ready to upload.`;
        }


        const formData = new FormData();
        formData.append("file", file);

        fetch("/fileUpload", {
            method: "POST",
            body: formData
        }).then((response)=>{
            return response.json()
        }).then((responseL2)=>{
            console.log(responseL2.msg)
        })
    });


const homeBtn = document.getElementById("homeBtn");
const driveBtn = document.getElementById("driveBtn");

const homePage = document.getElementById("homePage");
const myDrivePage = document.getElementById("myDrivePage");

function showPage(page) {

    homePage.classList.remove("active");
    myDrivePage.classList.remove("active");

    homeBtn.classList.remove("active");
    driveBtn.classList.remove("active");

    if (page === "home") {
        homePage.classList.add("active");
        homeBtn.classList.add("active");
    } else {
        myDrivePage.classList.add("active");
        driveBtn.classList.add("active");
    }
}

homeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    showPage("home");
});

driveBtn.addEventListener("click", (e) => {
    e.preventDefault();
    showPage("drive");
});


const driveList = document.getElementById("driveList");

function addFile(name, size){

    driveList.insertAdjacentHTML(
        "beforeend",
        `
        <li class="drive-row">

            <span class="drive-name">${name}</span>

            <span class="drive-size">${size}</span>

        </li>
        `
    );

}


addFile("notes.pdf", "842 KB");
addFile("video.mp4", "1.3 GB");
addFile("project.zip", "95 MB");