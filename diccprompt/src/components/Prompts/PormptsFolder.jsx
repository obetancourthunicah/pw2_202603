import { useState } from 'react';
import Folder from "../Folder";
import { getFolders, createFolder, saveToLocalStorage} from '../../store';

// const folderData = [
//     {
//         folderName:"Común",
//         amountOfPrompts:5,
//         lastModified:new Date().toISOString()
//     },
//     {
//         folderName:"Universidad",
//         amountOfPrompts:15,
//         lastModified:new Date().toISOString()
//     },
//     {
//         folderName:"Trabajo",
//         amountOfPrompts:95,
//         lastModified:new Date().toISOString()
//     },
//     {
//         folderName:"Iglesia",
//         amountOfPrompts:45,
//         lastModified:new Date().toISOString()
//     },
//      {
//         folderName:"Amigos",
//         amountOfPrompts:5,
//         lastModified:new Date().toISOString()
//     },
// ]
// ;

const PromptsFolder = ()=>{
    const [folders, setFolders] = useState(getFolders());
    const [folderName, setFolderName] = useState("");
    return(
        <>
            <h2>Prompts Folder</h2>
            <section className="folder-create">
                <input
                    type="text"
                    name="folderName"
                    value={folderName}
                    placeholder="Folder name"
                    aria-label="Folder name"
                    onChange={(e)=>{setFolderName(e.target.value)}}
                />
                <button
                    type="button"
                    aria-label="Create folder"
                    onClick={
                    (e)=>{
                        e.preventDefault();
                        e.stopPropagation();
                        if(!(/^\s*$/.test(folderName))){
                            createFolder(folderName);
                            saveToLocalStorage();
                            setFolders(getFolders());
                            setFolderName("");
                        }
                    }
                }>
                    +
                </button>
            </section>
            <section className="flex flex-wrap gap-4">
                {
                    folders.map(
                        (folder) => {
                            return (
                                <Folder
                                    key={folder.name}
                                    folderName={folder.name}
                                    amountOfPrompts={folder.prompts.length}
                                    lastModified={folder.updated}
                                />
                            )
                        }
                    )
                }

            </section>
        </>

    )
}

export default PromptsFolder;