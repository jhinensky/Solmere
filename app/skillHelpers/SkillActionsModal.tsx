import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SkillActionsModalProps {
  visible: boolean;
  skill: {
    id: string;
    name: string;
    note: string;
    goalHours: number;
    color?: string; // Added color property
    verifiedHours?: number;
    manualHours?: number;
  };
  onClose: () => void;
  onEdit: () => void;
  onManualHours: () => void;
  onDelete: () => void;
}

export const SkillActionsModal = ({
  visible,
  skill,
  onClose,
  onEdit,
  onManualHours,
  onDelete,
}: SkillActionsModalProps) => {
  
  const formatHours = (hours: number) => {
    const wholeHours = Math.floor(hours);
    const minutes = Math.round((hours - wholeHours) * 60);
    return `${wholeHours}h:${minutes}m`;
  };

  // Calculate total hours if available
  const totalHours = (skill.verifiedHours || 0) + (skill.manualHours || 0);
  
  // Calculate progress percentage (capped at 100%)
  const progressPercentage = skill.goalHours > 0 
    ? Math.min((totalHours / skill.goalHours) * 100, 100) 
    : 0;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      {/* Clickable overlay that closes the modal */}
      <TouchableOpacity 
        style={styles.modalOverlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        {/* Main modal content */}
        <View style={styles.modalContainer}>
          {/* Draggable handle indicator */}
          <TouchableOpacity style={styles.dragHandle} activeOpacity={1}>
            <View style={styles.dragHandleIndicator} />
          </TouchableOpacity>
          
          {/* Skill information section */}
          <View style={styles.skillInfoContainer}>
            <Text style={styles.skillName}>{skill.name}</Text>
            
            {/* Only show goal progress if goal is set */}
            {skill.goalHours > 0 && (
              <View style={styles.goalContainer}>
                <Text style={styles.goalLabel}>Goal Progress</Text>
                <View style={styles.goalProgressContainer}>
                  <View style={styles.goalProgressBar}>
                    <View 
                      style={[
                        styles.goalProgressFill, 
                        { 
                          width: `${progressPercentage}%`,
                          backgroundColor: skill.color || '#f47c30' // Fallback to orange
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.goalProgressText}>
                    {formatHours(totalHours)} / {formatHours(skill.goalHours)}
                  </Text>
                </View>
              </View>
            )}
            
            {/* Only show note if it exists */}
            {skill.note && (
              <View style={styles.noteContainer}>
                <Text style={styles.noteLabel}>Note</Text>
                <Text style={styles.skillNote}>{skill.note}</Text>
              </View>
            )}
          </View>

          {/* Action buttons */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={onEdit}
            >
              <Text style={styles.actionText}>Edit Skill</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton}
              onPress={onManualHours}
            >
              <Text style={styles.actionText}>Add Manual Hours</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionButton, styles.deleteButton]}
              onPress={onDelete}
            >
              <Text style={[styles.actionText, styles.deleteText]}>Delete Skill</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#040726',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  dragHandle: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  dragHandleIndicator: {
    width: 40,
    height: 4,
    backgroundColor: '#6976a2',
    borderRadius: 2,
  },
  skillInfoContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#101340',
    marginBottom: 15,
  },
  skillName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  goalContainer: {
    marginBottom: 15,
  },
  goalLabel: {
    color: '#e6f0ff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  goalProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  goalProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#101340',
    borderRadius: 4,
    marginRight: 12,
    overflow: 'hidden',
  },
  goalProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  goalProgressText: {
    color: '#bbbbbb',
    fontSize: 12,
    fontWeight: '500',
    minWidth: 60,
  },
  noteContainer: {
    marginBottom: 10,
  },
  noteLabel: {
    color: '#e6f0ff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  skillNote: {
    color: '#bbbbbb',
    fontSize: 14,
    lineHeight: 20,
  },
  actionsContainer: {
    gap: 10,
  },
  actionButton: {
    backgroundColor: '#101340',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  deleteButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#f4313f',
  },
  deleteText: {
    color: '#f4313f',
  },
});