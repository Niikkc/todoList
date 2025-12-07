from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
import pickle



# def predict_priority(text : str) -> str:
#     text = text.lower()
    
#     urgentIndicators = ["urgent", "asap", "immediately", "right now", "today"]
    
#     mediumIndicators = ["soon", "this week"]
    
#     lowIndicators = ["sometime"]
    
#     for word in urgentIndicators:
#         if word in text:
#             return "high"
    
#     for word in mediumIndicators:
#         if word in text:
#             return "medium"
    
#     return "low"


x_train = [
    "Finish report today",
    "Email John soon",
    "Buy groceries",
    "Call mom immediately",
    "Organize desk tomorrow"
    ]

y_train = [
    "high",
    "medium",
    "low",
    "high",
    "medium"
]

vectorizer = CountVectorizer()
xv = vectorizer.fit_transform( x_train )

model = MultinomialNB()
model.fit(xv, y_train)

with open("model.pkl", "wb") as f:
    pickle.dump((vectorizer, model), f)

def predict_priority(text : str) -> str:
    with open("model.pkl", "rb") as f:
        vectorizer, model = pickle.load(f)
    x = vectorizer.transform([text])
    return model.predict(x)[0]
