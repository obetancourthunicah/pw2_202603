let diccPrompts = {
    folders: [],
    lastSync: null
}

const folderTemplate = {
    name: "",
    created: null,
    updated: null,
    prompts: []
}

const promptTemplate = {
    alias: "",
    prompt: "",
    created: null,
    updated: null,
    queried: []
}

const LOCALSTORAGEKEY = "diccpromptsdata";

function saveToLocalStorage(){
    diccPrompts.lastSync = (new Date()).toISOString();
    window.localStorage.setItem(
        LOCALSTORAGEKEY,
        JSON.stringify(diccPrompts)
    );
}

function loadFromLocalStorage(){
    const tmp = window.localStorage.getItem(LOCALSTORAGEKEY);
    if (tmp) {
        diccPrompts = JSON.parse(tmp);
    }
}

function getFolders() {
    return [...diccPrompts.folders];
}

function createFolder(folder) {
    console.log("Create Folder Invocked:", folder);
    const tmpFolder = diccPrompts.folders.find(fld=>fld.name===folder);
    if (!tmpFolder) {
        diccPrompts.folders.push(
            {
                ...folderTemplate,
                name: folder,
                created: (new Date()).toISOString(),
                updated: (new Date()).toISOString()
            }
        )
    }
}

function savePromptToFolder(folder, alias, prompt) {
    const tmpFolder = diccPrompts.folders.find(fld=>fld.name===folder);
    if( tmpFolder ) {
        const tmpPrompt = tmpFolder.prompts.find(prt => prt.alias === alias);
        if (tmpPrompt) {
            tmpPrompt.prompt = prompt;
            tmpPrompt.updated = new Date();
        } else {
            tmpFolder.prompts.push(
                {
                    ...promptTemplate,
                    alias,
                    prompt,
                    created: new Date(),
                    updated: new Date()
                }
            )
        }
    }
}

function savePromptQuieried(folder, alias) {
     const tmpFolder = diccPrompts.folders.find(fld=>fld.name===folder);
    if( tmpFolder ) {
        const tmpPrompt = tmpFolder.prompts.find(prt => prt.alias === alias);
        if (tmpPrompt) {
            tmpPrompt.queried.push((new Date()).toISOString());
        }
    }
}

function getPromptsFromFolder(folder) {
    const filterFolder = diccPrompts.folders.find((fld)=>fld.name===folder)
    if (filterFolder) {
        return filterFolder.prompts;
    }
    return [];
}

export {
    saveToLocalStorage,
    loadFromLocalStorage,
    getFolders,
    createFolder,
    savePromptToFolder,
    savePromptQuieried,
    getPromptsFromFolder
}

