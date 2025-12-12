import React from "react";
import { setUserProfile } from "../features/userProfile/userProfileSlice/userProfileSlice";
import { UserProfile } from '../models/redux-models';
import { useAppDispatch, useAppSelector } from "../hooks.ts/redux-hooks";
import './UserProfile.css';

const UserProfilePanel: React.FC = () => {
    const userProfile: UserProfile = useAppSelector((state: any) => state.userProfile);
    const dispatch = useAppDispatch();

    const loadProfile = () => {
        //simulate loading a user profile from an API
        const profileData = {
            name: 'John Doe',
            email: 'john@example.com',
            interests: ["basketball", "music", "programming"]
        };
        
        //dispatch the user profile to the Redux store
        dispatch(setUserProfile(profileData));

    };

    if (!userProfile) {
        return (
            <div className='user-profile-empty'>
                <h1 className='user-profile-title'>UserProfile</h1>
                <button className='user-profile-button' onClick={loadProfile}>Load Profile</button>
            </div>
        )
    }

    return(
        <div className='user-profile-container'>
        <h1 className='user-profile-title'>UserProfile</h1>
        <div className='user-profile-content'>
            <p className='user-profile-field'><strong>Name:</strong> {userProfile.name}</p>
            <p className='user-profile-field'><strong>Email:</strong> {userProfile.email}</p>
            <p className='user-profile-field'><strong>Interests:</strong> {userProfile.interests ? userProfile.interests.join(', ') : ''}</p>

        <button className='user-profile-button' onClick={loadProfile}>Load Profile</button>
        </div>
        </div>
    );
};      

export default UserProfilePanel;