import { ADD_INSCRIPTION} from "./TypesActions"

export default function add_inscription(idStg, nomStg, filiereStg) {
    return { 
        type: ADD_INSCRIPTION,
        paload: {
            id: idStg,
            nom: nomStg,
            filiere: filiereStg
        }
    }
}
/*



export function remove_inscription(idStg) {

    return { //retour d'une action
        type: ADD_INSCRIPTION,
        paload: {
            id: idStg,
            nom: nomStg,
            filiere: filiereStg
        }
    }
}
export function add_noe(idStg, nomStg, filiereStg) {

    return { //retour d'une action
        type: ADD_INSCRIPTION,
        paload: {
            id: idStg,
            nom: nomStg,
            filiere: filiereStg
        }
    }


}
export function remove_note(idNote) {

    return { //retour d'une action
        type: ADD_INSCRIPTION,
        paload: {
            id: idStg,
            nom: nomStg,
            filiere: filiereStg
        }
    }
    export function update_note(idNote) {

        return { //retour d'une action
            type: ADD_INSCRIPTION,
            paload: {
                id: idStg,
                nom: nomStg,
                filiere: filiereStg
            }
        }

}
*/