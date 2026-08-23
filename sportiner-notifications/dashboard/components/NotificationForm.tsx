import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

const RECIPIENT_OPTIONS = ['All Users', 'Active Players', 'New Signups'];

export default function NotificationForm() {
  const [recipient, setRecipient] = useState(RECIPIENT_OPTIONS[0]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [sent, setSent] = useState(false);

  function handleSend() {
    if (!title.trim() || !content.trim()) return;
    setSent(true);
    setTitle('');
    setContent('');
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <View style={styles.card}>
      <Text style={styles.header}>Send Notification</Text>

      <Text style={styles.fieldLabel}>To</Text>
      <View style={styles.pillRow}>
        {RECIPIENT_OPTIONS.map((option) => {
          const isSelected = recipient === option;
          return (
            <TouchableOpacity
              key={option}
              onPress={() => setRecipient(option)}
              style={[styles.pill, isSelected && styles.pillSelected]}
            >
              <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.fieldLabel}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter notification title"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.fieldLabel}>Content</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Type your message..."
        value={content}
        onChangeText={setContent}
        multiline
        maxLength={500}
      />
      <Text style={styles.charCount}>{content.length}/500</Text>

      <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
        <Text style={styles.sendButtonText}>Send Notification</Text>
      </TouchableOpacity>

      {sent && (
        <View style={styles.successBox}>
          <Text style={styles.successText}>Notification sent to {recipient}!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  header: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 13,
    color: '#6B6B6B',
    marginBottom: 6,
    marginTop: 12,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2CB5B0',
  },
  pillSelected: {
    backgroundColor: '#2CB5B0',
  },
  pillText: {
    fontSize: 13,
    color: '#2CB5B0',
  },
  pillTextSelected: {
    color: '#FFFFFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 11,
    color: '#A0A0A0',
    textAlign: 'right',
    marginTop: 4,
  },
  sendButton: {
    marginTop: 16,
    backgroundColor: '#2CB5B0',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  successBox: {
    marginTop: 12,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#E6F7F6',
    alignItems: 'center',
  },
  successText: {
    color: '#2CB5B0',
    fontWeight: '500',
  },
});