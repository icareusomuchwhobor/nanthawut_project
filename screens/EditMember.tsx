import React, {useState, useEffect} from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'axios';
import {BASE_API_URL} from './globals';

const EditMember = ({navigation, route}: {navigation: any; route: any}) => {
  // --- States ---
  const [id_mem, setId] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sex, setSex] = useState('');
  const [birthday, setBirthday] = useState(new Date());
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [country, setCountry] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  // ดึงข้อมูลจาก params มาใส่ใน state ครั้งแรก
  useEffect(() => {
    const user = route.params.member;
    if (user) {
      setId(user.id_mem);
      setName(user.name_mem);
      setEmail(user.email_mem);
      setPassword(user.password_mem);
      setSex(user.sex_mem.toString());
      setBirthday(new Date(user.birthday_mem));
      setPhone(user.phone_mem);
      setAddress(user.address_mem);
      setZipcode(user.zipcode_mem);
      setCountry(user.country_mem);
    }
  }, [route.params.member]);

  // --- Helpers ---
  const getFormattedDate = (date: Date) => {
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
  };

  // --- Handlers ---
  const handleEdit = async () => {
    if (!name || !email || !password || !sex || !phone || !address || !zipcode || !country) {
      Alert.alert('Error', 'กรุณากรอกข้อมูลให้ครบทุกช่อง');
      return;
    }

    Alert.alert('ยืนยันการแก้ไข', 'คุณต้องการบันทึกการเปลี่ยนแปลงใช่หรือไม่?', [
      {text: 'ยกเลิก', style: 'cancel'},
      {
        text: 'บันทึก',
        onPress: async () => {
          try {
            await axios.put(`${BASE_API_URL}/membersedit`, {
              id_mem,
              name_mem: name,
              email_mem: email,
              password_mem: password,
              sex_mem: sex,
              birthday_mem: getFormattedDate(birthday),
              phone_mem: phone,
              address_mem: address,
              zipcode_mem: zipcode,
              country_mem: country,
            });
            Alert.alert('สำเร็จ', 'แก้ไขข้อมูลเรียบร้อยแล้ว');
            navigation.goBack();
          } catch (error) {
            Alert.alert('ผิดพลาด', 'ไม่สามารถแก้ไขข้อมูลได้');
          }
        },
      },
    ]);
  };

  const handleDel = async () => {
    Alert.alert('คำเตือน', 'คุณต้องการลบสมาชิกรายนี้ใช่หรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้', [
      {text: 'ยกเลิก', style: 'cancel'},
      {
        text: 'ลบข้อมูล',
        style: 'destructive',
        onPress: async () => {
          try {
            await axios.delete(`${BASE_API_URL}/membersdel`, {
              data: {id_mem},
            });
            Alert.alert('สำเร็จ', 'ลบสมาชิกเรียบร้อยแล้ว');
            navigation.goBack();
          } catch (error) {
            Alert.alert('ผิดพลาด', 'ไม่สามารถลบข้อมูลได้');
          }
        },
      },
    ]);
  };

  // --- UI ---
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={{flex: 1}}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Name:</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <Text style={styles.label}>Email:</Text>
        <TextInput style={styles.input} keyboardType="email-address" value={email} onChangeText={setEmail} />

        <Text style={styles.label}>Password:</Text>
        <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />

        <Text style={styles.label}>Sex:</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={sex} onValueChange={itemValue => setSex(itemValue)}>
            <Picker.Item label="Male" value="1" />
            <Picker.Item label="Female" value="2" />
          </Picker>
        </View>

        <Text style={styles.label}>Birthday:</Text>
        <View style={styles.rowContainer}>
          <Text style={styles.dateText}>{birthday.toDateString()}</Text>
          <Button title="Select Date" onPress={() => setShowDatePicker(true)} />
          {showDatePicker && (
            <DateTimePicker
              value={birthday}
              mode="date"
              display="default"
              onChange={(event, selectedDate) => {
                setShowDatePicker(false);
                if (selectedDate) setBirthday(selectedDate);
              }}
            />
          )}
        </View>

        <Text style={styles.label}>Phone:</Text>
        <TextInput style={styles.input} keyboardType="phone-pad" value={phone} onChangeText={setPhone} />

        <Text style={styles.label}>Address:</Text>
        <TextInput style={styles.input} value={address} onChangeText={setAddress} multiline />

        <View style={{flexDirection: 'row', gap: 10}}>
          <View style={{flex: 1}}>
            <Text style={styles.label}>Zipcode:</Text>
            <TextInput style={styles.input} keyboardType="numeric" value={zipcode} onChangeText={setZipcode} />
          </View>
          <View style={{flex: 1}}>
            <Text style={styles.label}>Country:</Text>
            <TextInput style={styles.input} value={country} onChangeText={setCountry} />
          </View>
        </View>

        <View style={styles.buttonGroup}>
          <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.delButton} onPress={handleDel}>
            <Text style={styles.buttonText}>Delete Member</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {padding: 20, backgroundColor: '#f8f9fa'},
  label: {fontWeight: 'bold', marginBottom: 5, color: '#333'},
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 15,
    overflow: 'hidden',
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
  },
  dateText: {fontSize: 16, flex: 1},
  buttonGroup: {marginTop: 10, marginBottom: 40},
  editButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  delButton: {
    backgroundColor: '#dc3545',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {color: '#fff', fontWeight: 'bold', fontSize: 16},
});

export default EditMember;