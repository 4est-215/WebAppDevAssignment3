
const schedule = {
    Sunday: [],
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: []
};

const songList = [];

const playlists = [];


document.addEventListener("DOMContentLoaded", () => {
    initSongList();
    initPlaylistList();
    initPlaylistBtns();
    initAddSongBtn();
    initSearchBar();
    
    
    populatePlaylistViewer(playlists[0]); // populates with the first playlist
    // addToSchedule(playlists[0], "Sunday");
});

// initalizes the buttons for adding playlists to the schedule
function initPlaylistBtns() {
    // const addBtn = document.getElementById("addPlaylistBtn");
    

    // -------------------------------------------------------------
    // cosnts for playlist buttons
    const dialog = document.getElementById("playlistDialog");
    const cancelBtn = document.getElementById("cancelBtn");
    const dialogTitle = document.getElementById("dialogTitle");


    // Attach click listeners to all buttons with the class
    document.querySelectorAll(".button").forEach(button => {
        button.addEventListener("click", () => {
            const day = button.dataset.day;
            dialogTitle.textContent = `Schedule Playlist for ${day}`;
            populatePlaylistDropdown();
            dialog.showModal();
        });
    });

//   addBtn.addEventListener("click", () => {
//     dialog.showModal();
//   });

    cancelBtn.addEventListener("click", () => {
        dialog.close();
    });

    dialog.addEventListener("close", () => {
        const selectedPlaylist = document.getElementById("playlistSelect").value;
        const startTime = document.getElementById("startTime").value;
        const day = dialogTitle.textContent.replace("Schedule Playlist for ", "");
        const select = document.getElementById("playlistSelect");
        const selectedOption = select.options[select.selectedIndex];
        const playlistData = playlists[selectedOption.dataset.playlist];
        
        console.log(selectedOption.dataset.playlist);
        console.log(playlistData);

        if (selectedPlaylist && startTime) {
            console.log(`Scheduled ${playlistData.playlistName} at ${startTime} on ${day} with duration ${playlistData.playlistDuration}`);
            addToSchedule(playlistData, day);
        }
    });
}

// initalizes the button that adds songs to the current playlist
function initAddSongBtn(){
    // consts for add song button
    const addSongBtn = document.getElementById("addSongBtn");
    const songDialog = document.getElementById("addSongDialog");
    const songCancelBtn = document.getElementById("songCancelBtn");

    addSongBtn.addEventListener("click", () => {
        populateSongDropdown();
        songDialog.showModal();
    });
    songCancelBtn.addEventListener("click", () => {
        songDialog.close();
    });
    songDialog.addEventListener("close", () => {
        const select = document.getElementById("songSelect");
        const selectedSong = select.value;
        const selectedOption = select.options[select.selectedIndex];
        const songData = songList[selectedOption.dataset.songIndex];
        
        if (selectedSong){
            // get currently viewed playlist and add song to it then refresh viewer
            const header = document.getElementById("playlistTitleHeader");
            currPlaylist = playlists[header.dataset.playlistID];
            currPlaylist.playlistSongs.push(songData);
            populatePlaylistViewer(currPlaylist);
            console.log(`Added ${songData.songName} to ${currPlaylist.playlistName}`);
        }
    });
}

// populates the dropdown menu for adding a song to a playlist
function populateSongDropdown(){
    const select = document.getElementById("songSelect");
    select.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "--Select a song--";
    placeholder.disabled = true;
    placeholder.selected = true;
    select.appendChild(placeholder);

    let count = 0;
    songList.forEach(song => {
        const option = document.createElement("option");
        option.value = song.songName;
        option.textContent = song.songName;
        // option.dataset.playlist = playlist;
        option.dataset.songIndex = count;
        count += 1;
        // console.log(option.dataset.playlist);
        
        select.appendChild(option);
    });
}



// creates the playlist object
// function createPlaylist(playlistID, name, songs) {
//     let playlist = {
//         id: playlistID,
//         playlistName: name,
//         playlistSongs: songs,
//         playlistDuration: 0
//     };

//     totalDuration = 0;
//     songs.forEach(song => {
//         totalDuration += song.songLength;
//     });
//     playlist.duration = totalDuration;
//     return playlist;
// }

// creates the playlist object with a prototype
function Playlist(id, playlistName, playlistSongs){
    this.id = id;
    this.playlistName = playlistName;
    this.playlistSongs = playlistSongs;
    this.playlistDuration = 0;
}

// initalizes the available hardcoded songs to choose from
function initSongList(){
    songList.push({
        songName: "Song1",
        songLength: 3.5,
    });
    songList.push({
        songName: "Song2",
        songLength: 3.6,
    });
    songList.push({
        songName: "Song3",
        songLength: 2.5,
    });
    songList.push({
        songName: "Song4",
        songLength: 3.0,
    });
    songList.push({
        songName: "Song5",
        songLength: 1.8,
    });
}

// hard codes some playlists, will be provided by the producer 
function initPlaylistList(){
    // playlists.push(createPlaylist(0, "Playlist_1", [songList[0]]));
    // playlists.push(createPlaylist(1, "Playlist_2", [songList[1]]));
    // playlists.push(createPlaylist(2, "Playlist_3", [songList[2]]));

    playlists.push(new Playlist(0, "Playlist_1", [songList[0]]));
    playlists.push(new Playlist(1, "Playlist_2", [songList[1]]));
    playlists.push(new Playlist(2, "Playlist_3", [songList[2]]));

    
    console.log(playlists);
}

// dynamically populates the dropdown menu for adding a playlist to the schedule
function populatePlaylistDropdown() {
    const select = document.getElementById("playlistSelect");
    select.innerHTML = ""; // Clear existing options

    // Add default placeholder
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "--Select a playlist--";
    placeholder.disabled = true;
    placeholder.selected = true;
    select.appendChild(placeholder);

    // Add options from array
    let count = 0;
    playlists.forEach(playlist => {
        const option = document.createElement("option");
        option.value = playlist.playlistName;
        option.textContent = playlist.playlistName;
        // option.dataset.playlist = playlist;
        option.dataset.playlist = count;
        count += 1;
        // console.log(option.dataset.playlist);
        
        select.appendChild(option);
    });
}

// populates the playlist viewer with the playlist
function populatePlaylistViewer(playlist){
    // changing the title
    const header = document.getElementById("playlistTitleHeader");
    header.textContent = `Playlist: ${playlist.playlistName}`;
    header.dataset.playlistID = playlist.id;

    // populating the songs
    const ul = document.getElementById("songul");
    ul.innerHTML = "";

    let count = 1;
    playlist.playlistSongs.forEach(song => {
        const li = document.createElement("li");
        li.textContent = `${count} ${song.songName}`;
        count += 1;
        ul.appendChild(li);
    });
}

// adds the playlist to the schedule under the given day
function addToSchedule(playlist, day){
    // determine the day
    if (day === "Sunday"){
        schedule.Sunday.push(playlist);
        console.log(`Added playlist: ${playlist.playlistName} to Sunday`);
    }
    else if (day === "Monday"){
        schedule.Monday.push(playlist);
    }
    else if (day === "Tuesday"){
        schedule.Tuesday.push(playlist);
    }
    else if (day === "Wednesday"){
        schedule.Wednesday.push(playlist);
    }
    else if (day === "Thursday"){
        schedule.Thursday.push(playlist);
    }
    else if (day === "Friday"){
        schedule.Friday.push(playlist);
    }
    else if (day === "Saturday"){
        schedule.Saturday.push(playlist);
    }
    else {
        console.error(`Invalid day: ${day}`);
    }

    // refresh the DOM after modifying the sched
    populateSchedule();
}

// populates the schedule view using the schedule object
function populateSchedule(){
    function iteratePlaylists(day, containerID){
        const container = document.getElementById(containerID);
        // clear the day first
        container.innerHTML = "";
        day.forEach(playlist => {
            // create a div and add it to container
            const div = document.createElement("div");
            div.textContent = playlist.playlistName;
            div.dataset.playlistID = playlist.id;

            container.appendChild(div);

            div.addEventListener("click", () => {
                populatePlaylistViewer(playlists[div.dataset.playlistID]);
            });
        });
    }

    iteratePlaylists(schedule.Sunday, "SundayContainer");
    iteratePlaylists(schedule.Monday, "MondayContainer");
    iteratePlaylists(schedule.Tuesday, "TuesdayContainer");
    iteratePlaylists(schedule.Wednesday, "WednesdayContainer");
    iteratePlaylists(schedule.Thursday, "ThursdayContainer");
    iteratePlaylists(schedule.Friday, "FridayContainer");
    iteratePlaylists(schedule.Saturday, "SaturdayContainer");
}


function initSearchBar(){
    const optionList = [];
    playlists.forEach(playlist => {
        optionList.push(playlist.playlistName);
    });

    songList.forEach(song => {
        optionList.push(song.songName);
    });
    
    const searchInput = document.getElementById("searchInput");
    const dropdownList = document.getElementById("dropdownList");
    
    function updateDropdown(filter = "") {
        dropdownList.innerHTML = "";
        const filtered = optionList.filter(p =>
            p.toLowerCase().includes(filter.toLowerCase())
        );
        
        filtered.forEach(name => {
            const item = document.createElement("div");
            item.textContent = name;
            item.addEventListener("click", () => {
                searchInput.value = name;
                dropdownList.style.display = "none";
                searchFor(name);
                console.log("Selected playlist:", name);
            });
            dropdownList.appendChild(item);
        });
        
        dropdownList.style.display = filtered.length ? "block" : "none";
    }
    
    searchInput.addEventListener("input", () => {
        updateDropdown(searchInput.value);
    });
    
    searchInput.addEventListener("focus", () => {
        updateDropdown(searchInput.value);
    });
    
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".dropdown")) {
            dropdownList.style.display = "none";
        }
    });
}

// searches for the playlist or song by name, if playlist it populates the viewer, if song it adds to current playlist
function searchFor(searchString){
    // search in playlists first
    playlists.forEach(playlist => {
        if(playlist.playlistName === searchString){
            // load the playlist to the viewer
            populatePlaylistViewer(playlist);
            return;
        }
    });

    // search in songs next
    songList.forEach(song => {
        if(song.songName === searchString){
            // add song to the current playlist
            const header = document.getElementById("playlistTitleHeader");
            const currPlaylist = playlists[header.dataset.playlistID];
            currPlaylist.playlistSongs.push(song);
            populatePlaylistViewer(currPlaylist);
            return;
        }
    }) 
}