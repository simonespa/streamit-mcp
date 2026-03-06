export interface Station {
    id: string;
    name: string;
}

export const STATIONS_DATA: Station[] = [
    { id: 'bbc_radio_one', name: 'BBC Radio 1' },
    { id: 'bbc_radio_one_anthems', name: 'BBC Radio 1 Anthems' },
    { id: 'bbc_radio_one_dance', name: 'BBC Radio 1 Dance' },
    { id: 'bbc_1xtra', name: 'BBC Radio 1Xtra' },
    { id: 'bbc_radio_two', name: 'BBC Radio 2' },
    { id: 'bbc_radio_three', name: 'BBC Radio 3' },
    { id: 'bbc_radio_three_unwind', name: 'BBC Radio 3 Unwind' },
    { id: 'bbc_radio_fourfm', name: 'BBC Radio 4' },
    { id: 'bbc_radio_four_extra', name: 'BBC Radio 4 Extra' },
    { id: 'bbc_radio_five_live', name: 'BBC Radio 5 Live' },
    { id: 'bbc_radio_five_live_sports_extra', name: 'BBC Radio 5 Sports Extra' },
    { id: 'bbc_6music', name: 'BBC Radio 6 Music' },
    { id: 'bbc_asian_network', name: 'BBC Asian Network' },
    { id: 'bbc_world_service', name: 'BBC World Service' },
    { id: 'bbc_sounds_news', name: 'BBC Live News' },
    { id: 'bbc_radio_scotland_fm', name: 'BBC Radio Scotland' }
];

export const getStreamUrl = (stationId: string) => {
    return `https://a.files.bbci.co.uk/ms6/live/3441A116-B12E-4D2F-ACA8-C1984642FA4B/audio/simulcast/dash/uk/pc_hd_abr_v2/aks/${stationId}.mpd`;
};

export const getIconUrl = (stationId: string) => {
    let iconId = stationId;
    if (stationId === 'bbc_radio_scotland_fm') {
        iconId = 'bbc_radio_scotland';
    } else if (stationId === 'bbc_radio_fourfm') {
        iconId = 'bbc_radio_four';
    }
    return `https://sounds.files.bbci.co.uk/3.9.4/networks/${iconId}/colour_default.svg`;
};
