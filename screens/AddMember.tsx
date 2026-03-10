import React, {useState} from 'react';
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

const AddMember = ({navigation}: {navigation: any}) => {
  // --- States ---
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sex, setSex] = useState('1'); // ตั้ง Default เป็น Male
  const [birthday, setBirthday] = useState(new Date());
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [country, setCountry] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  // --- Logic ---
  const handleAdd = async () => {
    if (!name || !email || !password || !phone || !address || !zipcode || !country) {
      Alert.alert('Error', 'กรุณากรอกข้อมูลให้ครบทุกช่อง');
      return;
    }

    Alert.alert('ยืนยัน', 'คุณต้องการบันทึกข้อมูลสมาชิกรายนี้ใช่หรือไม่?', [
      {text: 'ยกเลิก', style: 'cancel'},
      {
        text: 'ตกลง',
        onPress: async () => {
          try {
            const formattedDate = birthday.toISOString().split('T')[0];
            await axios.post(`${BASE_API_URL}/membersadd`, {
              name_mem: name,
              email_mem: email,
              password_mem: password,
              sex_mem: sex,
              birthday_mem: formattedDate,
              phone_mem: phone,
              address_mem: address,
              zipcode_mem: zipcode,
              country_mem: country,
            });
            Alert.alert('สำเร็จ', 'เพิ่มสมาชิกเรียบร้อยแล้ว');
            navigation.goBack();
          } catch (error) {
            Alert.alert('ผิดพลาด', 'ไม่สามารถเพิ่มข้อมูลได้');
          }
        },
      },
    ]);
  };

  // --- UI Components ---
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{flex: 1}}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.label}>Name:</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Full Name" />

        <Text style={styles.label}>Email:</Text>
        <TextInput
          style={styles.input}
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          placeholder="example@mail.com"
        />

        <Text style={styles.label}>Password:</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true} // ปิดบังรหัสผ่าน
          placeholder="Password"
        />

        <View style={styles.row}>
          <View style={{flex: 1}}>
            <Text style={styles.label}>Sex:</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={sex}
                onValueChange={itemValue => setSex(itemValue)}>
                <Picker.Item label="Male" value="1" />
                <Picker.Item label="Female" value="2" />
              </Picker>
            </View>
          </View>
        </View>

        <Text style={styles.label}>Birthday:</Text>
        <View style={styles.datePickerRow}>
          <Text style={styles.dateText}>{birthday.toDateString()}</Text>
          <Button title="เลือกวันที่" onPress={() => setShowDatePicker(true)} />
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
        <TextInput 
          style={styles.input} 
          value={phone} 
          onChangeText={setPhone} 
          keyboardType="phone-pad" 
        />

        <Text style={styles.label}>Address:</Text>
        <TextInput style={styles.input} value={address} onChangeText={setAddress} multiline />

        <View style={{flexDirection: 'row', gap: 10}}>
          <View style={{flex: 1}}>
            <Text style={styles.label}>Zipcode:</Text>
            <TextInput 
              style={styles.input} 
              value={zipcode} 
              onChangeText={setZipcode} 
              keyboardType="numeric" 
            />
          </View>
          <View style={{flex: 1}}>
            <Text style={styles.label}>Country:</Text>
            <TextInput style={styles.input} value={country} onChangeText={setCountry} />
          </View>
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>ยืนยันการเพิ่มสมาชิก</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {padding: 20, backgroundColor: '#f8f9fa'},
  label: {fontWeight: '600', color: '#333', marginBottom: 5},
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  // เพิ่ม row ตรงนี้เพื่อแก้บัคบรรทัด 95
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 15,
    overflow: 'hidden',
  },
  datePickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
  },
  dateText: {fontSize: 16, color: '#555'},
  addButton: {
    marginTop: 20,
    marginBottom: 40,
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    elevation: 5,
  },
  addButtonText: {color: '#fff', fontWeight: 'bold', fontSize: 16},
});

export default AddMember;