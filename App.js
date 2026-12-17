
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Laravel API address
const API_URL = 'http://192.168.1.4:8000/api/tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch all tasks from Laravel
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok) {
        throw new Error('Could not load tasks');
      }

      setTasks(result.data || []);
    } catch (err) {
      setError('Unable to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch one task by its ID
  const openTaskDetails = async (id) => {
    try {
      setDetailsLoading(true);
      setError('');

      const response = await fetch(`${API_URL}/${id}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error('Task not found');
      }

      setSelectedTask(result.data || result);
    } catch (err) {
      setError('Unable to load task details.');
    } finally {
      setDetailsLoading(false);
    }
  };

  // Load tasks when the app starts
  useEffect(() => {
    fetchTasks();
  }, []);

  // Screen 2: Task Details
  if (selectedTask) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />

        <View style={styles.header}>
          <Text style={styles.headerTitle}>Task Details</Text>
        </View>

        <View style={styles.detailsCard}>
          <Text style={styles.taskTitle}>
            {selectedTask.title}
          </Text>

          <Text style={styles.detail}>
            ID: {selectedTask.id}
          </Text>

          <Text style={styles.detail}>
            Status: {selectedTask.status}
          </Text>

          <Text style={styles.detail}>
            Priority: {selectedTask.priority}
          </Text>

          <Text style={styles.detail}>
            Due Date: {selectedTask.due_date}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setSelectedTask(null)}
        >
          <Text style={styles.buttonText}>Back to Tasks</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // Screen 1: Tasks List
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Task Manager</Text>
        <Text style={styles.subtitle}>
          Tasks stored in Laravel Backend
        </Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#2563EB" />
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={fetchTasks}
          >
            <Text style={styles.buttonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.taskCard}
              onPress={() => openTaskDetails(item.id)}
            >
              <Text style={styles.taskTitle}>
                {item.title}
              </Text>

              <Text style={styles.detail}>
                Status: {item.status}
              </Text>

              <Text style={styles.detail}>
                Priority: {item.priority}
              </Text>

              <Text style={styles.link}>
                View Details →
              </Text>
            </TouchableOpacity>
          )}
        />
      )}

      {detailsLoading && (
        <ActivityIndicator size="large" color="#2563EB" />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 6,
  },
  list: {
    padding: 16,
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 14,
    borderRadius: 12,
    elevation: 2,
  },
  taskTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  detail: {
    fontSize: 15,
    color: '#4B5563',
    marginBottom: 8,
  },
  link: {
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 8,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 22,
    borderRadius: 14,
    elevation: 3,
  },
  backButton: {
    backgroundColor: '#2563EB',
    marginHorizontal: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    marginTop: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
    fontSize: 16,
  },
});
