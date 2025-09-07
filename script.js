// Student Portal Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const openModalBtn = document.getElementById('openModal');
    const studentModal = document.getElementById('studentModal');
    const closeBtn = document.getElementById('closeBtn');
    const closeBtnSelection = document.getElementById('closeBtnSelection');
    const viewBtn = document.getElementById('viewBtn');
    const studentSelection = document.getElementById('studentSelection');
    const progressReport = document.getElementById('progressReport');
    const subjectHeaders = document.querySelectorAll('.subject-header');

    // Open modal when clicking the open button
    openModalBtn.addEventListener('click', function() {
        studentModal.style.display = 'block';
        // Reset to student selection screen
        showStudentSelection();
    });

    // Close modal when clicking the close button (progress report)
    closeBtn.addEventListener('click', function() {
        studentModal.style.display = 'none';
        // Reset to student selection screen
        showStudentSelection();
    });

    // Close modal when clicking the close button (student selection)
    closeBtnSelection.addEventListener('click', function() {
        studentModal.style.display = 'none';
        // Reset to student selection screen
        showStudentSelection();
    });

    // Close modal when clicking outside of it
    studentModal.addEventListener('click', function(event) {
        if (event.target === studentModal) {
            studentModal.style.display = 'none';
            showStudentSelection();
        }
    });

    // Transition from student selection to progress report
    viewBtn.addEventListener('click', function() {
        showProgressReport();
    });

    // Accordion functionality for subject items
    subjectHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const subjectItem = this.parentElement;
            const isActive = subjectItem.classList.contains('active');
            
            // Close all other accordion items
            document.querySelectorAll('.subject-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                subjectItem.classList.add('active');
            }
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && studentModal.style.display === 'block') {
            studentModal.style.display = 'none';
            showStudentSelection();
        }
    });

    // Function to show student selection screen
    function showStudentSelection() {
        studentSelection.classList.add('active');
        progressReport.classList.remove('active');
        
        // Close all accordion items
        document.querySelectorAll('.subject-item').forEach(item => {
            item.classList.remove('active');
        });
    }

    // Function to show progress report screen
    function showProgressReport() {
        studentSelection.classList.remove('active');
        progressReport.classList.add('active');
    }

    // Add smooth transitions and animations
    function addTransitionEffects() {
        // Add loading animation to view button
        viewBtn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });

        // Add hover effects to subject items
        document.querySelectorAll('.subject-item').forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // Initialize transition effects
    addTransitionEffects();

    // Add accessibility features
    function addAccessibilityFeatures() {
        // Add ARIA labels and roles
        studentModal.setAttribute('role', 'dialog');
        studentModal.setAttribute('aria-labelledby', 'modal-title');
        studentModal.setAttribute('aria-modal', 'true');
        
        // Add focus management
        openModalBtn.addEventListener('click', function() {
            setTimeout(() => {
                viewBtn.focus();
            }, 100);
        });
        
        viewBtn.addEventListener('click', function() {
            setTimeout(() => {
                const firstSubject = document.querySelector('.subject-header');
                if (firstSubject) {
                    firstSubject.focus();
                }
            }, 300);
        });
        
        // Add keyboard navigation for accordion
        subjectHeaders.forEach(header => {
            header.setAttribute('tabindex', '0');
            header.setAttribute('role', 'button');
            header.setAttribute('aria-expanded', 'false');
            
            header.addEventListener('keydown', function(event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    this.click();
                }
            });
            
            header.addEventListener('click', function() {
                const isActive = this.parentElement.classList.contains('active');
                this.setAttribute('aria-expanded', isActive.toString());
            });
        });
    }

    // Initialize accessibility features
    addAccessibilityFeatures();

    // Add data persistence (localStorage)
    function saveStudentData() {
        const studentData = {
            name: 'ARTHUR READ',
            gradeLevel: 6,
            subjects: [
                {
                    name: 'Art',
                    grade: 'A',
                    performance: 'Excellent',
                    note: 'Arthur shows exceptional creativity and artistic vision. His use of color and composition demonstrates advanced understanding of artistic principles. He consistently exceeds expectations and shows great potential in visual arts.'
                },
                {
                    name: 'Social Studies',
                    grade: 'C',
                    performance: 'Satisfactory',
                    note: 'Arthur demonstrates basic understanding of historical concepts and current events. He participates in class discussions but could benefit from more detailed analysis of primary sources and deeper engagement with complex topics.'
                },
                {
                    name: 'Language Arts',
                    grade: 'B',
                    performance: 'Satisfactory',
                    note: 'Arthur shows good reading comprehension and writing skills. His essays demonstrate clear thinking and organization. He could improve in grammar and vocabulary usage to reach the next level.'
                },
                {
                    name: 'Physical Education',
                    grade: 'B',
                    performance: 'Good',
                    note: 'Arthur shows good physical fitness and sportsmanship. He participates actively in team sports and demonstrates leadership qualities. His coordination and endurance have improved throughout the semester.'
                },
                {
                    name: 'Science',
                    grade: 'D',
                    performance: 'Needs Improvement',
                    note: 'Arthur struggles with scientific concepts and lab procedures. He needs additional support in understanding experimental methods and data analysis. Extra tutoring and hands-on practice would be beneficial.'
                },
                {
                    name: 'Math',
                    grade: 'F',
                    performance: 'Unsatisfactory',
                    note: 'Arthur is struggling significantly with mathematical concepts and problem-solving. He needs intensive support and remediation. Consider additional tutoring, modified assignments, and regular progress monitoring.'
                }
            ]
        };
        
        localStorage.setItem('studentData', JSON.stringify(studentData));
    }

    // Initialize data
    saveStudentData();


    // Add responsive behavior
    function addResponsiveBehavior() {
        function handleResize() {
            if (window.innerWidth < 768) {
                document.querySelectorAll('.subject-info').forEach(info => {
                    info.style.flexDirection = 'column';
                    info.style.alignItems = 'flex-start';
                });
            } else {
                document.querySelectorAll('.subject-info').forEach(info => {
                    info.style.flexDirection = 'row';
                    info.style.alignItems = 'center';
                });
            }
        }
        
        window.addEventListener('resize', handleResize);
        handleResize(); // Initial call
    }

    // Initialize responsive behavior
    addResponsiveBehavior();
});
