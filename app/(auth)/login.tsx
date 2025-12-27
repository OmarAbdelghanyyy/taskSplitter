import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from "@/config/supabase";

export default function HomeScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dark, setDark] = useState(false);
  
  async function loginAndGetRole (email:string, password:string) {
    const {data : authData, error: authError} = await supabase.auth.signInWithPassword({email, password})
    if (authError){
      alert(authError.message)
    }
    const user = authData.user
    
    if (!user){
      alert("Login Failed, user not found")
    }
    const {data, error} = await supabase.from('team_members').select('roles ( role_name )').eq('user_id', user?.id).single()
    
    return data?.roles.role_name
  }

  function renderByRole(role: string){
    switch(role){
      case 'Admin':
        break;
      default : 
      return;

  }
}
  const handleLogin = async () => {
    const role = await loginAndGetRole(email, password)
    renderByRole(role)
  }
  return (
    <View
      style = {[
        styles.container,
        dark && styles.darkContainer
      ]}
    >
      {/* Dark mode toggle */}
      <Pressable
        onPress = {() => setDark(!dark)}
        style = {styles.themeToggle}
      >
        <Ionicons
          name = {dark ? 'sunny' : 'moon'}
          size = {32}
          color = {dark ? '#fbbf24' : '#1f2f4a'}
        />
      </Pressable>

      {/* Form */}
      <View style = {styles.form}>
        <Text style = {styles.title}>
          WeSplit
        </Text>
        <Text style = {[styles.label, dark && styles.darkText]}>
          Username
        </Text>
        <TextInput
          style = {[
            styles.input,
            dark && styles.darkInput
          ]}
          value = {email}
          onChangeText = {setEmail}
          placeholder = "Enter your email"
          placeholderTextColor = {dark ? '#94a3b8' : '#9ca3af'}
        />

        <Text style = {[styles.label, dark && styles.darkText]}>
          Password
        </Text>
        
        <TextInput
          style = {[
            styles.input,
            dark && styles.darkInput
          ]}
          value = {password}
          onChangeText = {setPassword}
          placeholder = "Enter your password"
          placeholderTextColor = {dark ? '#94a3b8' : '#9ca3af'}
          secureTextEntry
          textContentType = "password"
        />
        <Pressable 
          style = {styles.button}
          onPress = {handleLogin}
        >
          <Text style = {styles.buttonText}> Login </Text>
        </Pressable>
      </View>
      
    </View>
  );

}
const styles = StyleSheet.create({
  /* Screen */
  container: {
    flex : 1,
    backgroundColor : '#ffffff',
    justifyContent : 'center',
    alignItems : 'center',
  },

  darkContainer: {
    backgroundColor : '#0f172a',
  },

  /* Theme toggle */
  themeToggle: {
    position : 'absolute',
    top : 60,
    right : 30,
  },

  /* Form */
  form: {
    width : '85%',
  },

  /* Text */
  label: {
    marginBottom: 6,
    color : '#1f2937',
    fontWeight : '500',
  },

  darkText: {
    color : '#e5e7eb',
  },

  /* Inputs */
  input: {
    borderWidth : 1,
    borderColor : '#007ACC', 
    backgroundColor : '#ffffff',
    padding : 12,
    borderRadius : 8,
    marginBottom : 16,
    color : '#000000',
  },

  darkInput: {
    backgroundColor : '#020617',
    borderColor : '#38bdf8',
    color : '#ffffff',
  },

  title : {
    textAlign : 'center',
    fontSize : 50,
    fontWeight : '700',
    color : '#007ACC',
    marginBottom : 32,
  },

   button: {
    backgroundColor: '#007ACC',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },


});

