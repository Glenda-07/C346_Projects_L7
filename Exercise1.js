// Exercise 1
import React from 'react';
import {View, Text} from 'react-native';

const Exercise1 = () => {
    return (
        <View style={{marginTop: 30}}>

            <Text style={{fontSize: 24}}>RP Values</Text>
            <Text style={{fontSize: 16, color:"green"}}>Excellence</Text>
            <Text style={{fontSize: 16, backgroundColor:"yellow"}}>Customer-centric</Text>
            <Text style={{fontSize: 16, fontStyle:"italic"}}>Integrity</Text>
            <Text style={{fontSize: 16, textAlign:"center"}}>Teamwork</Text>
            <Text style={{fontSize: 16, color:"white",backgroundColor:"black"}}>Enterprising</Text>
        </View>
    );
};

export default Exercise1;
