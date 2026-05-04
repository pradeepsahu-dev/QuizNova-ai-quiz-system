class QuizStore {
    constructor() {

        // 🔐 USERS
        this.users = JSON.parse(localStorage.getItem('users')) || [];

        // 📚 QUIZZES (only set first time)
        if (!localStorage.getItem('quizzes')) {
            this.quizzes = [

                // OOPs
                {
                    id: '1',
                    title: 'OOPs',
                    description: 'Object Oriented Programming',
                    category: 'Programming',
                    timeLimit: 600,
                    createdAt: new Date(),
                    questions: [
                        {id:'1',type:'single',question:'OOP stands for?',options:['Object Oriented Programming','Open Program','Order Program','None'],correctAnswer:'Object Oriented Programming'},
                        {id:'2',type:'single',question:'Encapsulation means?',options:['Data hiding','Data showing','Loop','None'],correctAnswer:'Data hiding'},
                        {id:'3',type:'single',question:'Inheritance is?',options:['Reuse code','Delete code','Loop','None'],correctAnswer:'Reuse code'},
                        {id:'4',type:'single',question:'Polymorphism means?',options:['Many forms','One form','Loop','None'],correctAnswer:'Many forms'},
                        {id:'5',type:'single',question:'Class is?',options:['Blueprint','Object','Function','None'],correctAnswer:'Blueprint'},
                        {id:'6',type:'single',question:'Object is?',options:['Instance of class','Function','Loop','None'],correctAnswer:'Instance of class'},
                        {id:'7',type:'single',question:'Abstraction hides?',options:['Complexity','Data','Loop','None'],correctAnswer:'Complexity'},
                        {id:'8',type:'single',question:'Constructor is?',options:['Special method','Loop','Class','None'],correctAnswer:'Special method'},
                        {id:'9',type:'single',question:'Destructor is?',options:['Delete object','Create object','Loop','None'],correctAnswer:'Delete object'},
                        {id:'10',type:'single',question:'Method is?',options:['Function in class','Variable','Loop','None'],correctAnswer:'Function in class'}
                    ]
                },

                // Computer Networks
                {
                    id: '2',
                    title: 'Computer Networks',
                    description: 'Networking Basics',
                    category: 'Networking',
                    timeLimit: 600,
                    createdAt: new Date(),
                    questions: [
                        {id:'1',type:'single',question:'IP stands for?',options:['Internet Protocol','Input Process','Loop','None'],correctAnswer:'Internet Protocol'},
                        {id:'2',type:'single',question:'OSI layers?',options:['7','5','3','2'],correctAnswer:'7'},
                        {id:'3',type:'single',question:'LAN means?',options:['Local Area Network','Loop','None','Wide'],correctAnswer:'Local Area Network'},
                        {id:'4',type:'single',question:'WAN means?',options:['Wide Area Network','Loop','None','Local'],correctAnswer:'Wide Area Network'},
                        {id:'5',type:'single',question:'Router is?',options:['Device','Program','Loop','None'],correctAnswer:'Device'},
                        {id:'6',type:'single',question:'HTTP is?',options:['Protocol','Program','Loop','None'],correctAnswer:'Protocol'},
                        {id:'7',type:'single',question:'DNS is?',options:['Domain Name System','Loop','None','Data'],correctAnswer:'Domain Name System'},
                        {id:'8',type:'single',question:'Ping command?',options:['Check connection','Loop','None','Delete'],correctAnswer:'Check connection'},
                        {id:'9',type:'single',question:'TCP is?',options:['Protocol','Loop','None','Program'],correctAnswer:'Protocol'},
                        {id:'10',type:'single',question:'Switch is?',options:['Device','Loop','None','Program'],correctAnswer:'Device'}
                    ]
                },

                // DBMS
                {
                    id: '3',
                    title: 'DBMS',
                    description: 'Database System',
                    category: 'Database',
                    timeLimit: 600,
                    createdAt: new Date(),
                    questions: [
                        {id:'1',type:'single',question:'DBMS stands for?',options:['Database Management System','Loop','None','Data'],correctAnswer:'Database Management System'},
                        {id:'2',type:'single',question:'Primary key?',options:['Unique','Duplicate','Loop','None'],correctAnswer:'Unique'},
                        {id:'3',type:'single',question:'SQL is?',options:['Query language','Loop','None','Program'],correctAnswer:'Query language'},
                        {id:'4',type:'single',question:'Row means?',options:['Record','Loop','None','Column'],correctAnswer:'Record'},
                        {id:'5',type:'single',question:'Column means?',options:['Field','Loop','None','Row'],correctAnswer:'Field'},
                        {id:'6',type:'single',question:'Normalization?',options:['Reduce redundancy','Loop','None','Increase'],correctAnswer:'Reduce redundancy'},
                        {id:'7',type:'single',question:'Foreign key?',options:['Reference','Loop','None','Primary'],correctAnswer:'Reference'},
                        {id:'8',type:'single',question:'Table is?',options:['Data structure','Loop','None','Program'],correctAnswer:'Data structure'},
                        {id:'9',type:'single',question:'Index?',options:['Speed up','Loop','None','Slow'],correctAnswer:'Speed up'},
                        {id:'10',type:'single',question:'DB type?',options:['Relational','Loop','None','All'],correctAnswer:'Relational'}
                    ]
                },

                // Operating System
                {
                    id: '4',
                    title: 'Operating System',
                    description: 'OS Basics',
                    category: 'System',
                    timeLimit: 600,
                    createdAt: new Date(),
                    questions: [
                        {id:'1',type:'single',question:'OS stands for?',options:['Operating System','Loop','None','Open'],correctAnswer:'Operating System'},
                        {id:'2',type:'single',question:'Kernel?',options:['Core part','Loop','None','Program'],correctAnswer:'Core part'},
                        {id:'3',type:'single',question:'Process?',options:['Running program','Loop','None','Stop'],correctAnswer:'Running program'},
                        {id:'4',type:'single',question:'Thread?',options:['Lightweight process','Loop','None','Heavy'],correctAnswer:'Lightweight process'},
                        {id:'5',type:'single',question:'Deadlock?',options:['Blocked state','Loop','None','Free'],correctAnswer:'Blocked state'},
                        {id:'6',type:'single',question:'Paging?',options:['Memory management','Loop','None','Delete'],correctAnswer:'Memory management'},
                        {id:'7',type:'single',question:'Virtual memory?',options:['Extra memory','Loop','None','Delete'],correctAnswer:'Extra memory'},
                        {id:'8',type:'single',question:'File system?',options:['Manage files','Loop','None','Delete'],correctAnswer:'Manage files'},
                        {id:'9',type:'single',question:'Semaphore?',options:['Sync tool','Loop','None','Delete'],correctAnswer:'Sync tool'},
                        {id:'10',type:'single',question:'Scheduling?',options:['Process selection','Loop','None','Delete'],correctAnswer:'Process selection'}
                    ]
                }

            ];

            localStorage.setItem('quizzes', JSON.stringify(this.quizzes));

        } else {
            this.quizzes = JSON.parse(localStorage.getItem('quizzes'));
        }

        // 📝 ATTEMPTS
        this.attempts = JSON.parse(localStorage.getItem('attempts')) || [];

        // 👤 CURRENT USER
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    }

    saveState() {
        localStorage.setItem('users', JSON.stringify(this.users));
        localStorage.setItem('quizzes', JSON.stringify(this.quizzes));
        localStorage.setItem('attempts', JSON.stringify(this.attempts));

        if (this.currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        } else {
            localStorage.removeItem('currentUser');
        }
    }

    signup(email, password, role) {
        const existingUser = this.users.find(u => u.email === email);

        if (existingUser) {
            return { success: false, message: "User already exists" };
        }

        this.users.push({ email, password, role });
        this.saveState();

        return { success: true };
    }

    login(email, password) {
        const user = this.users.find(
            u => u.email === email && u.password === password
        );

        if (user) {
            this.currentUser = user;
            this.saveState();
            return user;
        }

        return null;
    }

    logout() {
        this.currentUser = null;
        this.saveState();
    }

    getAllQuizzes() {
        return this.quizzes;
    }

    getQuizById(id) {
        return this.quizzes.find(q => q.id === id);
    }

    createQuiz(quiz) {
        const newQuiz = {
            ...quiz,
            id: Date.now().toString(),
            createdAt: new Date()
        };

        this.quizzes.push(newQuiz);
        this.saveState();
    }

    submitAttempt(attempt) {
        this.attempts.push({
            ...attempt,
            id: Date.now().toString(),
            completedAt: new Date()
        });

        this.saveState();
    }

    getStudentAttempts(email) {
        return this.attempts.filter(a => a.studentEmail === email);
    }

    getLeaderboard() {
        const map = {};

        this.attempts.forEach(a => {
            if (!map[a.studentEmail]) {
                map[a.studentEmail] = {
                    studentEmail: a.studentEmail,
                    quizzesCompleted: 0,
                    totalScore: 0
                };
            }

            map[a.studentEmail].quizzesCompleted++;
            map[a.studentEmail].totalScore += (a.score / a.totalQuestions) * 100;
        });

        return Object.values(map).map(e => ({
            ...e,
            averageScore: e.totalScore / e.quizzesCompleted
        })).sort((a, b) => b.averageScore - a.averageScore);
    }
}

window.quizStore = new QuizStore();