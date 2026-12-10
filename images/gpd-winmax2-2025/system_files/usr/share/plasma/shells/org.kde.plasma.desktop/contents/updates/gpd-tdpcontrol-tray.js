// Show the TDP Control widget directly in the system tray instead of the "^" overflow.
// Plasma runs each update script once per user (tracked in plasmashellrc [Updates]).
const TDP_CONTROL = "org.opengamingcollective.tdpcontrol";

const allPanels = panels();

for (let i = 0; i < allPanels.length; ++i) {
    const trays = allPanels[i].widgets("org.kde.plasma.systemtray");

    for (let j = 0; j < trays.length; ++j) {
        const tray = trays[j];
        tray.currentConfigGroup = ["General"];

        let shownItems = tray.readConfig("shownItems", []);
        if (typeof shownItems === "string") {
            shownItems = shownItems ? shownItems.split(",") : [];
        }

        if (shownItems.indexOf(TDP_CONTROL) === -1) {
            shownItems.push(TDP_CONTROL);
            tray.writeConfig("shownItems", shownItems);
            tray.reloadConfig();
        }
    }
}
