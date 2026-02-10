import { useEffect, useState } from "react";
import { SpotifyMainPublicService } from "../../api/spotify-main-public";
import { User } from "../model/objects";
import ProfilePublic from "./public/profile";
import MainPublic from "./public/content";
import { CurrentTrackSuccessResponse } from "../../api/models/response-models";

const MyStatsPage = () => {
    const [profile, setProfile] = useState<User>();

    const [currentSong, setCurrentSong] = useState<CurrentTrackSuccessResponse | null>(null);
    const handleCurrentSong = (currentSong: CurrentTrackSuccessResponse | null) => {
        setCurrentSong(currentSong);
    }


    useEffect(() => {
        const getProfile = async () => {
            const profile = await SpotifyMainPublicService.getUser();
            console.log(profile);

            if (profile.status === 200 && profile.data) {
                setProfile(profile.data as User);
            }
        }
        void getProfile();
    }, [])

    return (
        <>

            <div className="flex flex-col my-8 mx-auto gap-4 w-10/12 max-w-xl md:max-w-full lg:max-w-[1000px] select-none">
                <ProfilePublic profile={profile} setCurrentSong={handleCurrentSong} />
                <MainPublic currentTrack={currentSong}/>
            </div>

        </>

    )
}

export default MyStatsPage;