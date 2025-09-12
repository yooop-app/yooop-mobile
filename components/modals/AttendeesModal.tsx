import React from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView
} from 'react-native';
import { CustomText, UserCard } from '../index';
import { COLORS } from '../../styles/Theme';
import { User } from '../../models';
import arrowLeft from '../../assets/images/arrow_left.png';

interface AttendeesModalProps {
  isVisible: boolean;
  onClose: () => void;
  attendees: User[];
}

const AttendeesModal: React.FC<AttendeesModalProps> = ({
  isVisible,
  onClose,
  attendees
}) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <TouchableOpacity
          style={styles.overlayTouchable}
          activeOpacity={1}
          onPress={onClose}
        />

        <View style={styles.modalContainer}>
          {/* Drag handle */}
          <TouchableOpacity
            style={styles.dragHandleContainer}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <View style={styles.dragHandle} />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Image source={arrowLeft} style={styles.arrowIcon} />
            </TouchableOpacity>
            <CustomText style={styles.modalTitle}>
              Attendees ({attendees?.length || 0})
            </CustomText>
            <View style={styles.placeholder} />
          </View>

          {/* Content */}
          <ScrollView
            style={styles.modalContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            {
              attendees.map((attendee: User, index: number) => (
                <UserCard key={attendee._id || index} user={attendee} />
              ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  overlayTouchable: {
    flex: 1,
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    minHeight: '50%',
  },
  dragHandleContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.lightGray,
    borderRadius: 2,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  closeButton: {
    padding: 8,
  },
  arrowIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.textBlack,
  },
  modalTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: COLORS.textBlack,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 36, // Same width as close button to center the title
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.darkGray,
  },
});

export default AttendeesModal;
