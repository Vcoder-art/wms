import { Routing } from "../utils/routing"


// export const options = [
//     { label: "Upload Master Files", value: "/upload-master-files" },
//     {
//         label: "Upload Transaction Files",
//         value: "/upload-master-files-trans",
//     },
//     { label: "SIP / STP / SWP", value: "/sipstpswp" },
//     { label: "Transactions", value: "/transaction" },
//     { label: "Tax Saving Investment", value: "/tax-saving-investments" },
//     { label: "Dividend", value: "/dividend" },
//     { label: "Folio Details", value: "/folio-details" },
//     { label: "Portfolio", value: "/portfolio" },
//     { label: "Data Management", value: "/data-management" },
//     { label: "Client Mapping", value: "/clientmapping" },
//     { label: "AUM Uploading", value: "/aum-upload-files" },
//     { label: "AUM Listing", value: "/aum-listing" },
//     {
//         label: "Reconciliation Listing",
//         value: "/reconciliation-listing",
//     },

//     {
//         label: "Prodigy Pro Users",
//         value: "/user",
//     },

//     {
//         label: "Rm Mapping",
//         value: "/rm-mapping"
//     },

//     {
//         label: "Create RM",
//         value: "/create-rm"

//     },

//     {
//         label: "RM wise report",
//         value: "/rm-wise-report"
//     },

//     {
//         label: "Notification",
//         value: "/notification"
//     },

//     {
//         label: "SIP Mining",
//         value: "/sip-mining"
//     },

//     { label: "Dashboard", value: "/" },
// ];


export function CommandController(text) {

     text = text.toLowerCase()
    
     console.log(text)

    if (text.includes("transaction")) {
        Routing.navigate("/transaction")
    } else if (text.includes("upload master files")) {
        Routing.navigate("/upload-master-files")
    } else if (text.includes("upload transaction files")) {
        Routing.navigate("/upload-master-files-trans")
    }else if (text.includes("sip stp")){
        Routing.navigate("/sipstpswp")
    }else if(text.includes("tax saving investment")) {
        Routing.navigate("/tax-saving-investments")
    }else if(text.includes("dividend")){
        Routing.navigate("/dividend")
    }else if(text.includes("folio details")){
        Routing.navigate("/folio-details")
    }else if(text.includes("portfolio")){
        Routing.navigate("/portfolio")
    }else if(text.includes("data management")){
        Routing.navigate("/data-management")
    }else if(text.includes("client mapping")){
        Routing.navigate("/clientmapping") 
    }else if(text.includes("aum uploading")){
        Routing.navigate("/aum-upload-files") 
    }else if(text.includes("aum listing")){
        Routing.navigate("/aum-listing") 
    }
}
